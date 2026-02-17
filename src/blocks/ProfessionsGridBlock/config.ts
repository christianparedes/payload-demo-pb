import type { Block } from 'payload'

export const ProfessionsGridBlock: Block = {
  slug: 'professionsGridBlock',
  interfaceName: 'ProfessionsGridBlock',
  labels: {
    singular: 'Berufe-Raster',
    plural: 'Berufe-Raster',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift',
      defaultValue: '23 Berufe am Puls des Lebens',
    },
    {
      name: 'subheading',
      type: 'text',
      label: 'Unterzeile',
    },
    {
      name: 'filterByLevel',
      type: 'select',
      label: 'Nach Stufe filtern',
      options: [
        { label: 'Alle', value: 'all' },
        { label: 'Berufliche Grundbildung (EBA/EFZ)', value: 'grundbildung' },
        { label: 'Höhere Fachschule (HF)', value: 'hf' },
        { label: 'Fachhochschule (Bachelor)', value: 'bachelor' },
      ],
      defaultValue: 'all',
    },
    {
      name: 'limit',
      type: 'number',
      label: 'Anzahl anzeigen',
      defaultValue: 6,
      min: 3,
      max: 24,
    },
    {
      name: 'showViewAll',
      type: 'checkbox',
      label: '„Alle anzeigen" Button',
      defaultValue: true,
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      options: [
        { label: 'Karten-Raster', value: 'grid' },
        { label: 'Bento-Grid', value: 'bento' },
        { label: 'Liste', value: 'list' },
      ],
      defaultValue: 'grid',
    },
  ],
}
