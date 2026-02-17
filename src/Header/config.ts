import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'audienceNav',
      type: 'array',
      label: 'Zielgruppen-Navigation',
      admin: {
        description: 'Die drei Hauptzielgruppen für die personalisierte Navigation',
      },
      fields: [
        {
          name: 'audience',
          type: 'select',
          label: 'Zielgruppe',
          required: true,
          options: [
            { label: 'Schülerinnen & Schüler', value: 'schueler' },
            { label: 'Eltern', value: 'eltern' },
            { label: 'Bildungsinstitute', value: 'bildungsinstitute' },
          ],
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
        {
          name: 'url',
          type: 'text',
          label: 'Link',
          required: true,
        },
        {
          name: 'icon',
          type: 'select',
          label: 'Icon',
          options: [
            { label: 'Schüler 🎓', value: 'graduation' },
            { label: 'Eltern 👨‍👩‍👧', value: 'family' },
            { label: 'Institut 🏫', value: 'building' },
          ],
        },
      ],
      maxRows: 3,
      defaultValue: [
        { audience: 'schueler', label: 'Schüler:innen', description: 'Berufe entdecken & starten', url: '/schueler', icon: 'graduation' },
        { audience: 'eltern', label: 'Eltern', description: 'Informieren & begleiten', url: '/eltern', icon: 'family' },
        { audience: 'bildungsinstitute', label: 'Bildungsinstitute', description: 'Partnerschaften & Infos', url: '/bildungsinstitute', icon: 'building' },
      ],
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Hauptnavigation',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
