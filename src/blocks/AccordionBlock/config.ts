import type { Block } from 'payload'

export const AccordionBlock: Block = {
  slug: 'accordionBlock',
  interfaceName: 'AccordionBlock',
  labels: {
    singular: 'FAQ / Akkordeon',
    plural: 'FAQs / Akkordeons',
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
      name: 'items',
      type: 'array',
      label: 'Fragen & Antworten',
      minRows: 1,
      fields: [
        {
          name: 'question',
          type: 'text',
          label: 'Frage',
          required: true,
        },
        {
          name: 'answer',
          type: 'richText',
          label: 'Antwort',
          required: true,
        },
      ],
    },
  ],
}
