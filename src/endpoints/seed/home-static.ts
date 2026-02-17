import type { RequiredDataFromCollectionSlug } from 'payload'

// Used for pre-seeded content so that the homepage is not empty
// This shows the puls-berufe.ch homepage before the CMS is fully seeded
export const homeStatic: RequiredDataFromCollectionSlug<'pages'> = {
  slug: 'home',
  _status: 'published',
  hero: {
    type: 'highImpact',
    richText: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: '23 Berufe am Puls des Lebens',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            tag: 'h1',
            version: 1,
          },
          {
            type: 'paragraph',
            children: [
              {
                type: 'text',
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: 'Entdecke deinen Weg in die Gesundheitsberufe der Schweiz. Für Schüler:innen, Eltern und Bildungsinstitute.',
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            textFormat: 0,
            version: 1,
          },
        ],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      },
    },
    links: [
      {
        link: {
          type: 'custom',
          url: '/schueler',
          label: 'Für Schüler:innen',
          appearance: 'default',
        },
      },
      {
        link: {
          type: 'custom',
          url: '/berufe',
          label: 'Alle Berufe',
          appearance: 'outline',
        },
      },
    ],
  },
  meta: {
    description:
      '23 Berufe am Puls des Lebens. Entdecke deinen Weg in die Gesundheitsberufe der Schweiz – für Schüler:innen, Eltern und Bildungsinstitute.',
    title: 'puls-berufe.ch — Gesundheitsberufe entdecken',
  },
  title: 'Startseite',
  layout: [
    {
      blockType: 'statsBlock',
      heading: 'Gesundheitsberufe in Zahlen',
      style: 'gradient',
      stats: [
        { value: '23', label: 'Gesundheitsberufe', description: 'Von EBA bis Master' },
        { value: '30+', label: 'Jahre Erfahrung', description: 'Seit 1993 aktiv' },
        { value: '56000', label: 'Besucher:innen', description: 'Jährlich an der Berufsmesse' },
        { value: '11', label: 'Kantone', description: 'In der ganzen Deutschschweiz' },
      ],
    },
    {
      blockType: 'audienceCardsBlock',
      heading: 'Was interessiert dich?',
      cards: [
        {
          audience: 'schueler',
          title: 'Ich bin Schüler:in',
          description: 'Du stehst vor der Berufswahl? Entdecke spannende Gesundheitsberufe und finde deinen Traumjob am Puls des Lebens.',
          ctaLabel: 'Berufe entdecken',
          ctaUrl: '/schueler',
          highlights: [
            { text: 'Berufsportraits & Videos' },
            { text: 'Schnuppertage buchen' },
            { text: 'Laufbahnberatung' },
            { text: 'Infoveranstaltungen' },
          ],
        },
        {
          audience: 'eltern',
          title: 'Ich bin Elternteil',
          description: 'Begleite dein Kind bei der Berufswahl. Informiere dich über Ausbildungswege, Anforderungen und Karrierechancen.',
          ctaLabel: 'Als Elternteil informieren',
          ctaUrl: '/eltern',
          highlights: [
            { text: 'Ausbildungswege verstehen' },
            { text: 'Lohn & Perspektiven' },
            { text: 'FAQ für Eltern' },
            { text: 'Beratungsangebote' },
          ],
        },
        {
          audience: 'bildungsinstitute',
          title: 'Ich bin Bildungsinstitut',
          description: 'Gewinne qualifizierte Lernende für deine Institution und gestalte die Zukunft der Gesundheitsversorgung mit.',
          ctaLabel: 'Partnerschaften entdecken',
          ctaUrl: '/bildungsinstitute',
          highlights: [
            { text: 'Ausbildungsplätze ausschreiben' },
            { text: 'Kooperationen' },
            { text: 'Berufsmessen teilnehmen' },
            { text: 'Lehrende weiterbilden' },
          ],
        },
      ],
    },
    {
      blockType: 'professionsGridBlock',
      heading: '23 Berufe am Puls des Lebens',
      subheading: 'Von der beruflichen Grundbildung bis zum Masterabschluss – finde deinen Weg',
      limit: 6,
      layout: 'bento',
      showViewAll: true,
    },
    {
      blockType: 'eventsListingBlock',
      heading: 'Nächste Veranstaltungen',
      limit: 4,
      showViewAll: true,
      style: 'cards',
    },
    {
      blockType: 'testimonialBlock',
      heading: 'Das sagen unsere Nutzer:innen',
      subheading: 'Echte Geschichten von Menschen, die ihren Weg in die Gesundheitsberufe gefunden haben',
      testimonials: [
        {
          quote: 'puls-berufe.ch hat mir geholfen, den richtigen Beruf zu finden. Die Infos sind super verständlich und ich konnte direkt einen Schnuppertag buchen!',
          name: 'Lena M.',
          role: 'Fachfrau Gesundheit EFZ, Lernende',
          profession: 'Stadtspital Zürich',
          audience: 'schueler',
        },
        {
          quote: 'Als Mutter war ich anfangs unsicher wegen der Pflege-Ausbildung. Aber die umfassenden Infos und die Beratung haben mich überzeugt – meine Tochter liebt ihren Beruf!',
          name: 'Sandra K.',
          role: 'Mutter einer FaGe-Lernenden',
          audience: 'eltern',
        },
        {
          quote: 'Nach 15 Jahren im Büro habe ich den Mut gefasst umzusteigen. Der Quereinstieg in die Pflege war die beste Entscheidung meines Lebens.',
          name: 'Thomas B.',
          role: 'Rettungssanitäter HF',
          profession: 'Vormals: IT-Projektmanager',
          audience: 'quereinstieg',
        },
      ],
    },
    {
      blockType: 'cta',
      richText: {
        root: {
          type: 'root',
          children: [
            {
              type: 'heading',
              tag: 'h2',
              children: [{ type: 'text', text: 'Bereit, deinen Puls zu spüren?', version: 1, detail: 0, format: 0, mode: 'normal', style: '' }],
              direction: 'ltr',
              format: '',
              indent: 0,
              version: 1,
            },
            {
              type: 'paragraph',
              children: [{ type: 'text', text: 'Lass dich kostenlos beraten und starte noch heute in deine Karriere in der Gesundheitsversorgung.', version: 1, detail: 0, format: 0, mode: 'normal', style: '' }],
              direction: 'ltr',
              format: '',
              indent: 0,
              textFormat: 0,
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      links: [
        {
          link: {
            type: 'custom',
            url: '/schueler',
            label: 'Jetzt starten',
            appearance: 'default',
          },
        },
        {
          link: {
            type: 'custom',
            url: '/veranstaltungen',
            label: 'Veranstaltungen',
            appearance: 'outline',
          },
        },
      ],
    },
  ],
}
