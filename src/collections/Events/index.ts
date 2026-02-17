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

export const Events: CollectionConfig = {
  slug: 'events',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['title', 'eventType', 'startDate', 'location'],
    useAsTitle: 'title',
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'events',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'events',
        req,
      }),
  },
  labels: {
    singular: 'Veranstaltung',
    plural: 'Veranstaltungen',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Titel',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Details',
          fields: [
            {
              name: 'eventType',
              type: 'select',
              label: 'Veranstaltungsart',
              required: true,
              options: [
                { label: 'Infoveranstaltung', value: 'info' },
                { label: 'Schnuppertag', value: 'schnuppertag' },
                { label: 'Berufsmesse', value: 'messe' },
                { label: 'Online-Info', value: 'online' },
                { label: 'Tag der offenen Tür', value: 'open-day' },
                { label: 'Workshop', value: 'workshop' },
              ],
            },
            {
              name: 'audience',
              type: 'select',
              label: 'Zielgruppe',
              hasMany: true,
              options: [
                { label: 'Schülerinnen & Schüler', value: 'schueler' },
                { label: 'Eltern', value: 'eltern' },
                { label: 'Bildungsinstitute', value: 'bildungsinstitute' },
                { label: 'Quereinstieg', value: 'quereinstieg' },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'startDate',
                  type: 'date',
                  label: 'Datum & Beginn',
                  required: true,
                  admin: {
                    date: {
                      pickerAppearance: 'dayAndTime',
                    },
                    width: '50%',
                  },
                },
                {
                  name: 'endDate',
                  type: 'date',
                  label: 'Ende',
                  admin: {
                    date: {
                      pickerAppearance: 'dayAndTime',
                    },
                    width: '50%',
                  },
                },
              ],
            },
            {
              name: 'location',
              type: 'text',
              label: 'Ort / Institution',
            },
            {
              name: 'address',
              type: 'text',
              label: 'Adresse',
            },
            {
              name: 'canton',
              type: 'select',
              label: 'Kanton',
              options: [
                { label: 'Zürich', value: 'ZH' },
                { label: 'Basel-Stadt', value: 'BS' },
                { label: 'Basel-Landschaft', value: 'BL' },
                { label: 'Graubünden', value: 'GR' },
                { label: 'Schaffhausen', value: 'SH' },
                { label: 'St. Gallen', value: 'SG' },
                { label: 'Thurgau', value: 'TG' },
                { label: 'Glarus', value: 'GL' },
                { label: 'Appenzell Ausserrhoden', value: 'AR' },
                { label: 'Appenzell Innerrhoden', value: 'AI' },
                { label: 'Online', value: 'online' },
              ],
            },
            {
              name: 'description',
              type: 'richText',
              label: 'Beschreibung',
            },
            {
              name: 'coverImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Titelbild',
            },
            {
              name: 'relatedProfessions',
              type: 'relationship',
              relationTo: 'professions',
              hasMany: true,
              label: 'Zugehörige Berufe',
            },
            {
              name: 'registrationUrl',
              type: 'text',
              label: 'Anmeldungs-Link',
            },
            {
              name: 'capacity',
              type: 'number',
              label: 'Maximale Teilnehmer:innen',
            },
            {
              name: 'isFree',
              type: 'checkbox',
              label: 'Kostenlos',
              defaultValue: true,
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
        revalidatePath('/veranstaltungen')
        revalidatePath(`/veranstaltungen/${doc?.slug}`)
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
