import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { StatsBlock } from '../../blocks/StatsBlock/config'
import { TestimonialBlock } from '../../blocks/TestimonialBlock/config'
import { AccordionBlock } from '../../blocks/AccordionBlock/config'
import { VideoBlock } from '../../blocks/VideoBlock/config'
import { AudienceCardsBlock } from '../../blocks/AudienceCardsBlock/config'
import { EventsListingBlock } from '../../blocks/EventsListingBlock/config'
import { ProfessionsGridBlock } from '../../blocks/ProfessionsGridBlock/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

const ALL_BLOCKS = [
  // Original blocks
  CallToAction,
  Content,
  MediaBlock,
  Archive,
  FormBlock,
  // Custom puls-berufe blocks
  StatsBlock,
  TestimonialBlock,
  AccordionBlock,
  VideoBlock,
  AudienceCardsBlock,
  EventsListingBlock,
  ProfessionsGridBlock,
]

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Seitentitel',
    },
    {
      name: 'audience',
      type: 'select',
      label: 'Zielgruppe (für Personalisierung)',
      options: [
        { label: 'Alle', value: 'all' },
        { label: 'Schüler:innen', value: 'schueler' },
        { label: 'Eltern', value: 'eltern' },
        { label: 'Bildungsinstitute', value: 'bildungsinstitute' },
      ],
      defaultValue: 'all',
      admin: {
        position: 'sidebar',
        description: 'Diese Seite wird der gewählten Zielgruppe hervorgehoben',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: ALL_BLOCKS,
              required: true,
              admin: {
                initCollapsed: true,
                description: 'Baue deine Seite mit diesen Blöcken auf. Ziehe sie in die gewünschte Reihenfolge.',
              },
            },
          ],
          label: 'Seiteninhalt',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
