import type { Block } from 'payload'

export const StatsBlock: Block = {
  slug: 'statsBlock',
  interfaceName: 'StatsBlock',
  labels: {
    singular: 'Statistiken',
    plural: 'Statistiken',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift (optional)',
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Statistiken',
      minRows: 2,
      maxRows: 6,
      fields: [
        {
          name: 'value',
          type: 'text',
          label: 'Wert (z.B. "23", "30+", "100%")',
          required: true,
        },
        {
          name: 'label',
          type: 'text',
          label: 'Bezeichnung',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          label: 'Kurzbeschreibung',
        },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: 'Design',
      options: [
        { label: 'Gradient Hintergrund', value: 'gradient' },
        { label: 'Dunkel', value: 'dark' },
        { label: 'Hell', value: 'light' },
        { label: 'Karten', value: 'cards' },
      ],
      defaultValue: 'gradient',
    },
  ],
}
