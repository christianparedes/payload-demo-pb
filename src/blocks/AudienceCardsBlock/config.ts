import type { Block } from 'payload'

export const AudienceCardsBlock: Block = {
  slug: 'audienceCardsBlock',
  interfaceName: 'AudienceCardsBlock',
  labels: {
    singular: 'Zielgruppen-Karten',
    plural: 'Zielgruppen-Karten',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift',
      defaultValue: 'Für wen ist puls-berufe.ch?',
    },
    {
      name: 'cards',
      type: 'array',
      label: 'Zielgruppen-Karten',
      maxRows: 3,
      fields: [
        {
          name: 'audience',
          type: 'select',
          label: 'Zielgruppe',
          required: true,
          options: [
            { label: 'Schüler:innen', value: 'schueler' },
            { label: 'Eltern', value: 'eltern' },
            { label: 'Bildungsinstitute', value: 'bildungsinstitute' },
          ],
        },
        {
          name: 'title',
          type: 'text',
          label: 'Titel',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Beschreibung',
          required: true,
        },
        {
          name: 'ctaLabel',
          type: 'text',
          label: 'Button-Text',
          defaultValue: 'Mehr erfahren',
        },
        {
          name: 'ctaUrl',
          type: 'text',
          label: 'Button-Link',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Bild',
        },
        {
          name: 'highlights',
          type: 'array',
          label: 'Highlights (stichpunkte)',
          maxRows: 4,
          fields: [
            {
              name: 'text',
              type: 'text',
              label: 'Punkt',
            },
          ],
        },
      ],
    },
  ],
}
