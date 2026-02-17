import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidatePath } from 'next/cache'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'

export const Professions: CollectionConfig = {
  slug: 'professions',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['title', 'level', 'duration'],
    useAsTitle: 'title',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'professions',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'professions',
        req,
      }),
  },
  labels: {
    singular: 'Beruf',
    plural: 'Berufe',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Berufsbezeichnung',
    },
    {
      name: 'shortTitle',
      type: 'text',
      label: 'Kurzbezeichnung (z.B. FaGe EFZ)',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Berufsprofil',
          fields: [
            {
              name: 'level',
              type: 'select',
              label: 'Ausbildungsstufe',
              required: true,
              options: [
                { label: 'Berufliche Grundbildung EBA', value: 'eba' },
                { label: 'Berufliche Grundbildung EFZ', value: 'efz' },
                { label: 'Höhere Fachschule HF', value: 'hf' },
                { label: 'Fachhochschule Bachelor', value: 'bachelor' },
                { label: 'Master', value: 'master' },
                { label: 'Weiterbildung', value: 'weiterbildung' },
              ],
            },
            {
              name: 'coverImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Titelbild',
            },
            {
              name: 'heroVideo',
              type: 'text',
              label: 'Portraitvideo URL (YouTube/Vimeo)',
            },
            {
              name: 'summary',
              type: 'textarea',
              label: 'Kurzbeschreibung (für Listenansicht)',
            },
            {
              name: 'description',
              type: 'richText',
              label: 'Ausführliche Beschreibung',
            },
            {
              name: 'color',
              type: 'select',
              label: 'Akzentfarbe',
              options: [
                { label: 'Magenta', value: 'magenta' },
                { label: 'Blau', value: 'blue' },
                { label: 'Türkis', value: 'teal' },
                { label: 'Violett', value: 'purple' },
              ],
              defaultValue: 'magenta',
            },
          ],
        },
        {
          label: 'Anforderungen & Fakten',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'duration',
                  type: 'text',
                  label: 'Ausbildungsdauer',
                  admin: { width: '50%' },
                },
                {
                  name: 'salary',
                  type: 'text',
                  label: 'Lohn / Stipendium',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'requirements',
              type: 'array',
              label: 'Voraussetzungen',
              fields: [
                {
                  name: 'requirement',
                  type: 'text',
                  label: 'Voraussetzung',
                },
              ],
            },
            {
              name: 'careerPaths',
              type: 'array',
              label: 'Karrierewege / Weiterbildung',
              fields: [
                {
                  name: 'path',
                  type: 'text',
                  label: 'Karriereweg',
                },
              ],
            },
            {
              name: 'workplaces',
              type: 'array',
              label: 'Tätigkeitsorte',
              fields: [
                {
                  name: 'place',
                  type: 'text',
                  label: 'Ort',
                },
              ],
            },
            {
              name: 'faqs',
              type: 'array',
              label: 'Häufige Fragen (FAQ)',
              fields: [
                {
                  name: 'question',
                  type: 'text',
                  label: 'Frage',
                },
                {
                  name: 'answer',
                  type: 'richText',
                  label: 'Antwort',
                },
              ],
            },
          ],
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
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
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
    slugField(),
  ],
  hooks: {
    afterChange: [
      ({ doc }) => {
        revalidatePath('/berufe')
        revalidatePath(`/berufe/${doc?.slug}`)
      },
    ],
  },
  versions: {
    drafts: {
      autosave: { interval: 100 },
      schedulePublish: true,
    },
    maxPerDoc: 20,
  },
}
