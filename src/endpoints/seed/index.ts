import type { CollectionSlug, GlobalSlug, Payload, PayloadRequest, File } from 'payload'

import { contactForm as contactFormData } from './contact-form'
import { contact as contactPageData } from './contact-page'
import { home } from './home'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'
import { post1 } from './post-1'
import { post2 } from './post-2'
import { post3 } from './post-3'

const collections: CollectionSlug[] = [
  'categories',
  'media',
  'pages',
  'posts',
  'events',
  'professions',
  'forms',
  'form-submissions',
  'search',
]

const globals: GlobalSlug[] = ['header', 'footer']

// German categories for puls-berufe.ch blog
const germanCategories = [
  'Ausbildung',
  'Pflege-Alltag',
  'FaGe',
  'Karriere',
  'Quereinstieg',
  'Infos für Eltern',
  'Bildungsinstitute',
  'Veranstaltungen',
]

export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding puls-berufe.ch demo database...')

  payload.logger.info(`— Clearing collections and globals...`)

  await Promise.all(
    globals.map((global) =>
      payload.updateGlobal({
        slug: global,
        data: {
          navItems: [],
        },
        depth: 0,
        context: {
          disableRevalidate: true,
        },
      }),
    ),
  )

  await Promise.all(
    collections.map((collection) =>
      payload.db.deleteMany({ collection, req, where: {} }).catch(() => {}),
    ),
  )

  await Promise.all(
    collections
      .filter((collection) => Boolean(payload.collections[collection]?.config.versions))
      .map((collection) => payload.db.deleteVersions({ collection, req, where: {} }).catch(() => {})),
  )

  payload.logger.info(`— Seeding demo user...`)

  await payload.delete({
    collection: 'users',
    depth: 0,
    where: {
      email: {
        equals: 'redaktion@puls-berufe.ch',
      },
    },
  })

  payload.logger.info(`— Seeding categories...`)

  const categoryDocs = await Promise.all(
    germanCategories.map((cat) =>
      payload.create({
        collection: 'categories',
        data: {
          title: cat,
          slug: cat.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/\s+/g, '-'),
        },
      }),
    ),
  )

  payload.logger.info(`— Seeding media...`)

  const [image1Buffer, image2Buffer, image3Buffer, hero1Buffer] = await Promise.all([
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-post1.webp',
    ),
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-post2.webp',
    ),
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-post3.webp',
    ),
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/main/templates/website/src/endpoints/seed/image-hero1.webp',
    ),
  ])

  const [demoAuthor, image1Doc, image2Doc, image3Doc, imageHomeDoc] = await Promise.all([
    payload.create({
      collection: 'users',
      data: {
        name: 'Redaktion puls-berufe.ch',
        email: 'redaktion@puls-berufe.ch',
        password: 'demo1234!',
      },
    }),
    payload.create({
      collection: 'media',
      data: { ...image1, alt: 'Gesundheitsberufe - Pflege Alltag' },
      file: image1Buffer,
    }),
    payload.create({
      collection: 'media',
      data: { ...image2, alt: 'Fachfrau Gesundheit EFZ' },
      file: image2Buffer,
    }),
    payload.create({
      collection: 'media',
      data: { ...image2, alt: 'Lernende im Gesundheitsbereich' },
      file: image3Buffer,
    }),
    payload.create({
      collection: 'media',
      data: { ...imageHero1, alt: 'puls-berufe.ch - Gesundheitsberufe der Schweiz' },
      file: hero1Buffer,
    }),
  ])

  payload.logger.info(`— Seeding blog posts (German)...`)

  const ausbildungCategory = categoryDocs[0]
  const pflegeCategory = categoryDocs[1]
  const fageCategory = categoryDocs[2]
  const karriereCategory = categoryDocs[3]
  const quereinstiegCategory = categoryDocs[4]

  const makeRichText = (text: string) => ({
    root: {
      type: 'root',
      children: [
        {
          type: 'paragraph',
          children: [{ type: 'text', text, version: 1, detail: 0, format: 0, mode: 'normal', style: '' }],
          direction: 'ltr' as const,
          format: '' as const,
          indent: 0,
          textFormat: 0,
          version: 1,
        },
      ],
      direction: 'ltr' as const,
      format: '' as const,
      indent: 0,
      version: 1,
    },
  })

  const post1Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: { disableRevalidate: true },
    data: {
      title: 'Mein erster Tag als FaGe-Lernende: Nervös, aber glücklich',
      slug: 'erster-tag-als-fage-lernende',
      _status: 'published',
      heroImage: image1Doc.id,
      publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      authors: [demoAuthor.id],
      categories: [fageCategory.id, ausbildungCategory.id],
      content: makeRichText(
        'Ich erinnere mich noch genau an meinen ersten Tag im Stadtspital. Der Geruch von Desinfektionsmittel, das Piepsen der Monitore, die bunten Uniformen – alles war neu und aufregend. Als Fachfrau Gesundheit EFZ im ersten Lehrjahr war ich natürlich nervös, aber das Team hat mich sofort herzlich aufgenommen. Schon am ersten Morgen durfte ich beim Waschen und Ankleiden einer älteren Patientin helfen. In diesem Moment wusste ich: Das ist genau der richtige Beruf für mich.',
      ),
    },
  })

  const post2Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: { disableRevalidate: true },
    data: {
      title: 'Quereinstieg mit 40: Wie ich vom Buchhalter zum Rettungssanitäter wurde',
      slug: 'quereinstieg-buchhalter-rettungssanitaeter',
      _status: 'published',
      heroImage: image2Doc.id,
      publishedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      authors: [demoAuthor.id],
      categories: [quereinstiegCategory.id, karriereCategory.id],
      content: makeRichText(
        'Mit 40 Jahren entschied ich mich für einen radikalen Schritt: Weg vom Bürostuhl, raus ins Leben. Als Buchhalter hatte ich einen sicheren Job, aber die Sinnhaftigkeit fehlte. Mein Neffe, ein Rettungssanitäter HF, hatte mir immer von seinem Beruf erzählt. Eines Abends sagte er: "Thomas, du solltest es einfach mal versuchen." Und so begann mein Weg. puls-berufe.ch hat mir geholfen, die Quereinstiegsmöglichkeiten zu verstehen und den Mut zu finden.',
      ),
    },
  })

  const post3Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: { disableRevalidate: true },
    data: {
      title: '5 Gründe, warum Pflege der beste Job der Welt ist',
      slug: '5-gruende-pflege-bester-job',
      _status: 'published',
      heroImage: image3Doc.id,
      publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      authors: [demoAuthor.id],
      categories: [pflegeCategory.id, karriereCategory.id],
      content: makeRichText(
        'Manchmal werde ich gefragt: "Ist Pflege nicht stressig und schlecht bezahlt?" Meine Antwort: Pflege ist anspruchsvoll – aber auch einer der sinnvollsten, vielseitigsten und zukunftssichersten Berufe überhaupt. In diesem Artikel erkläre ich, warum ich meinen Beruf als Pflegefachfrau HF liebe und was Aussenstehende oft falsch verstehen.',
      ),
    },
  })

  const post4Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: { disableRevalidate: true },
    data: {
      title: 'Was verdiene ich als Fachfrau Gesundheit EFZ? Alle Zahlen',
      slug: 'lohn-fachfrau-gesundheit-efz',
      _status: 'published',
      heroImage: image1Doc.id,
      publishedAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
      authors: [demoAuthor.id],
      categories: [fageCategory.id, ausbildungCategory.id],
      content: makeRichText(
        'Eine der häufigsten Fragen, die wir auf puls-berufe.ch erhalten: Was verdiene ich während der Ausbildung zur Fachfrau/-mann Gesundheit EFZ? Und was danach? Wir haben aktuelle Zahlen für alle Lehrjahre und verschiedene Kantone zusammengestellt.',
      ),
    },
  })

  const post5Doc = await payload.create({
    collection: 'posts',
    depth: 0,
    context: { disableRevalidate: true },
    data: {
      title: 'Von der FaGe zur Pflegefachfrau HF: Mein Karriereweg',
      slug: 'fage-zu-pflege-hf-karriereweg',
      _status: 'published',
      heroImage: image2Doc.id,
      publishedAt: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString(),
      authors: [demoAuthor.id],
      categories: [fageCategory.id, pflegeCategory.id, karriereCategory.id],
      content: makeRichText(
        'Nach meiner Ausbildung zur Fachfrau Gesundheit EFZ wollte ich mehr Verantwortung übernehmen. Der Schritt zur Höheren Fachschule Pflege war für mich der logische nächste Schritt. Drei Jahre intensive Ausbildung, viel Praxis in verschiedenen Fachbereichen – und heute arbeite ich als diplomierte Pflegefachfrau in der Intensivstation.',
      ),
    },
  })

  // Update related posts
  await Promise.all([
    payload.update({ id: post1Doc.id, collection: 'posts', data: { relatedPosts: [post2Doc.id, post3Doc.id] } }),
    payload.update({ id: post2Doc.id, collection: 'posts', data: { relatedPosts: [post1Doc.id, post5Doc.id] } }),
    payload.update({ id: post3Doc.id, collection: 'posts', data: { relatedPosts: [post4Doc.id, post5Doc.id] } }),
  ])

  payload.logger.info(`— Seeding professions...`)

  const professionData = [
    {
      title: 'Fachfrau/-mann Gesundheit EFZ',
      shortTitle: 'FaGe EFZ',
      slug: 'fachfrau-mann-gesundheit-efz',
      level: 'efz',
      summary: 'Die FaGe ist eine der meistgewählten Gesundheitsausbildungen der Schweiz – vielseitig, sinnvoll und zukunftssicher.',
      duration: '3 Jahre',
      salary: 'Lehrjahr 1: CHF 700–800 / LJ 3: CHF 1000–1100',
      color: 'magenta',
      _status: 'published',
    },
    {
      title: 'Pflegefachfrau/-mann HF',
      shortTitle: 'Pflege HF',
      slug: 'pflegefachfrau-mann-hf',
      level: 'hf',
      summary: 'Die Pflegeausbildung HF öffnet Türen in Spitäler, Kliniken und Langzeitpflege – mit besten Karrierechancen.',
      duration: '3 Jahre',
      salary: 'Ab CHF 5500–7000/Monat',
      color: 'blue',
      _status: 'published',
    },
    {
      title: 'Bachelor in Pflege',
      shortTitle: 'Bachelor Pflege',
      slug: 'bachelor-pflege',
      level: 'bachelor',
      summary: 'Akademische Pflegeausbildung mit breiten Karrieremöglichkeiten im In- und Ausland.',
      duration: '3 Jahre',
      salary: 'Ab CHF 6500/Monat',
      color: 'magenta',
      _status: 'published',
    },
    {
      title: 'Medizinische Praxisassistenz EFZ',
      shortTitle: 'MPA EFZ',
      slug: 'medizinische-praxisassistenz-efz',
      level: 'efz',
      summary: 'Im Herzen der Arztpraxis: als MPA bist du erste Anlaufstelle für Patient:innen.',
      duration: '3 Jahre',
      salary: 'Lehrjahr 1: CHF 750 / Nach Abschluss: ab CHF 4500',
      color: 'blue',
      _status: 'published',
    },
    {
      title: 'Rettungssanitäter/in HF',
      shortTitle: 'Rettungssanitäter HF',
      slug: 'rettungssanitaeter-hf',
      level: 'hf',
      summary: 'Action, Verantwortung und täglich Menschenleben retten – Rettungssanitäter:in ist ein besonderer Beruf.',
      duration: '3 Jahre',
      salary: 'Ab CHF 5500/Monat',
      color: 'magenta',
      _status: 'published',
    },
    {
      title: 'Dentalassistentin / Dentalassistent EFZ',
      shortTitle: 'DA EFZ',
      slug: 'dentalassistent-efz',
      level: 'efz',
      summary: 'Zahngesundheit für alle: als DA arbeitest du eng mit dem Behandlungsteam zusammen.',
      duration: '3 Jahre',
      salary: 'Lehrjahr 1: CHF 650 / Nach Abschluss: ab CHF 4200',
      color: 'blue',
      _status: 'published',
    },
  ]

  await Promise.all(
    professionData.map((p) =>
      payload.create({
        collection: 'professions',
        data: p as any,
        depth: 0,
        context: { disableRevalidate: true },
      }),
    ),
  )

  payload.logger.info(`— Seeding events...`)

  const futureDate = (daysFromNow: number, hour = 18, minute = 0) => {
    const d = new Date()
    d.setDate(d.getDate() + daysFromNow)
    d.setHours(hour, minute, 0, 0)
    return d.toISOString()
  }

  const eventData = [
    {
      title: 'Infoveranstaltung FaGe EFZ – Stadtspital Zürich Triemli',
      slug: 'infoveranstaltung-fage-efz-triemli',
      eventType: 'info',
      startDate: futureDate(7, 18, 0),
      endDate: futureDate(7, 20, 0),
      location: 'Stadtspital Zürich Triemli',
      address: 'Birmensdorferstr. 497, 8063 Zürich',
      canton: 'ZH',
      audience: ['schueler', 'eltern'],
      isFree: true,
      registrationUrl: 'https://puls-berufe.ch',
      _status: 'published',
    },
    {
      title: 'Schnuppertag Pflege HF – Schulen für Gesundheitsberufe Zürich',
      slug: 'schnuppertag-pflege-hf-sfgz',
      eventType: 'schnuppertag',
      startDate: futureDate(14, 8, 0),
      endDate: futureDate(14, 17, 0),
      location: 'Schulen für Gesundheitsberufe Zürich (SFGZ)',
      address: 'Mühlebachstrasse 17, 8008 Zürich',
      canton: 'ZH',
      audience: ['schueler'],
      isFree: true,
      _status: 'published',
    },
    {
      title: 'Online-Info: Quereinstieg in Gesundheitsberufe',
      slug: 'online-info-quereinstieg-gesundheitsberufe',
      eventType: 'online',
      startDate: futureDate(10, 19, 0),
      endDate: futureDate(10, 20, 30),
      location: 'Online (Zoom)',
      canton: 'online',
      audience: ['schueler', 'eltern', 'bildungsinstitute'],
      isFree: true,
      registrationUrl: 'https://puls-berufe.ch',
      _status: 'published',
    },
    {
      title: 'Berufsmesse Zürich – Stand puls-berufe.ch',
      slug: 'berufsmesse-zuerich-puls-berufe',
      eventType: 'messe',
      startDate: futureDate(30, 9, 0),
      endDate: futureDate(30, 18, 0),
      location: 'Messe Zürich',
      address: 'Wallisellenstrasse 49, 8050 Zürich',
      canton: 'ZH',
      audience: ['schueler', 'eltern'],
      isFree: true,
      _status: 'published',
    },
  ]

  await Promise.all(
    eventData.map((e) =>
      payload.create({
        collection: 'events',
        data: e as any,
        depth: 0,
        context: { disableRevalidate: true },
      }),
    ),
  )

  payload.logger.info(`— Seeding contact form...`)

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: contactFormData,
  })

  payload.logger.info(`— Seeding pages...`)

  const [_, contactPage] = await Promise.all([
    payload.create({
      collection: 'pages',
      depth: 0,
      data: home({ heroImage: imageHomeDoc, metaImage: image2Doc }),
    }),
    payload.create({
      collection: 'pages',
      depth: 0,
      data: contactPageData({ contactForm: contactForm }),
    }),
  ])

  payload.logger.info(`— Seeding globals (header & footer)...`)

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      data: {
        audienceNav: [
          { audience: 'schueler', label: 'Schüler:innen', description: 'Berufe entdecken & starten', url: '/schueler', icon: 'graduation' },
          { audience: 'eltern', label: 'Eltern', description: 'Informieren & begleiten', url: '/eltern', icon: 'family' },
          { audience: 'bildungsinstitute', label: 'Bildungsinstitute', description: 'Partnerschaften & Infos', url: '/bildungsinstitute', icon: 'building' },
        ],
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Berufe',
              url: '/berufe',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Blog',
              url: '/blog',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Veranstaltungen',
              url: '/veranstaltungen',
            },
          },
        ],
      },
    }),
    payload.updateGlobal({
      slug: 'footer',
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Admin',
              url: '/admin',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Über uns',
              url: '/ueber-uns',
            },
          },
        ],
      },
    }),
  ])

  payload.logger.info('Datenbank erfolgreich befüllt (puls-berufe.ch Demo)!')
}

async function fetchFileByURL(url: string): Promise<File> {
  const res = await fetch(url, {
    credentials: 'include',
    method: 'GET',
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch file from ${url}, status: ${res.status}`)
  }

  const data = await res.arrayBuffer()

  return {
    name: url.split('/').pop() || `file-${Date.now()}`,
    data: Buffer.from(data),
    mimetype: `image/${url.split('.').pop()}`,
    size: data.byteLength,
  }
}
