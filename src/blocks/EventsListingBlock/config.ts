import type { Block } from 'payload'

export const EventsListingBlock: Block = {
  slug: 'eventsListingBlock',
  interfaceName: 'EventsListingBlock',
  labels: {
    singular: 'Veranstaltungs-Liste',
    plural: 'Veranstaltungs-Listen',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift',
      defaultValue: 'Nächste Veranstaltungen',
    },
    {
      name: 'limit',
      type: 'number',
      label: 'Anzahl anzeigen',
      defaultValue: 4,
      min: 2,
      max: 12,
    },
    {
      name: 'filterByAudience',
      type: 'select',
      label: 'Nach Zielgruppe vorfiltern',
      options: [
        { label: 'Alle', value: 'all' },
        { label: 'Schüler:innen', value: 'schueler' },
        { label: 'Eltern', value: 'eltern' },
        { label: 'Bildungsinstitute', value: 'bildungsinstitute' },
      ],
      defaultValue: 'all',
    },
    {
      name: 'showFilters',
      type: 'checkbox',
      label: 'Filter-Optionen anzeigen',
      defaultValue: true,
    },
    {
      name: 'showViewAll',
      type: 'checkbox',
      label: '„Alle Veranstaltungen" Link anzeigen',
      defaultValue: true,
    },
    {
      name: 'style',
      type: 'select',
      label: 'Design',
      options: [
        { label: 'Karten', value: 'cards' },
        { label: 'Liste', value: 'list' },
      ],
      defaultValue: 'cards',
    },
  ],
}
