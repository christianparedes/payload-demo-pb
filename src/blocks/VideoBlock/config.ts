import type { Block } from 'payload'

export const VideoBlock: Block = {
  slug: 'videoBlock',
  interfaceName: 'VideoBlock',
  labels: {
    singular: 'Video',
    plural: 'Videos',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift (optional)',
    },
    {
      name: 'videoUrl',
      type: 'text',
      label: 'Video URL (YouTube oder Vimeo)',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      label: 'Beschriftung / Untertitel',
    },
    {
      name: 'style',
      type: 'select',
      label: 'Design',
      options: [
        { label: 'Vollbreite', value: 'full' },
        { label: 'Eingeschränkt (Container)', value: 'contained' },
        { label: 'Mit Hintergrund', value: 'background' },
      ],
      defaultValue: 'contained',
    },
    {
      name: 'autoplay',
      type: 'checkbox',
      label: 'Autoplay (stumm)',
      defaultValue: false,
    },
  ],
}
