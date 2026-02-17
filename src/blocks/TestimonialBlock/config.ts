import type { Block } from 'payload'

export const TestimonialBlock: Block = {
  slug: 'testimonialBlock',
  interfaceName: 'TestimonialBlock',
  labels: {
    singular: 'Erfahrungsberichte',
    plural: 'Erfahrungsberichte',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift',
    },
    {
      name: 'subheading',
      type: 'text',
      label: 'Unterzeile',
    },
    {
      name: 'testimonials',
      type: 'array',
      label: 'Erfahrungsberichte',
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          name: 'quote',
          type: 'textarea',
          label: 'Zitat',
          required: true,
        },
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Beruf / Funktion',
        },
        {
          name: 'profession',
          type: 'text',
          label: 'Ausbildung / Institution',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Foto',
        },
        {
          name: 'audience',
          type: 'select',
          label: 'Zielgruppe',
          options: [
            { label: 'Schüler:in', value: 'schueler' },
            { label: 'Elternteil', value: 'eltern' },
            { label: 'Quereinstieg', value: 'quereinstieg' },
            { label: 'Lernende/r', value: 'lernende' },
          ],
        },
      ],
    },
  ],
}
