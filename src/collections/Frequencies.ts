import type { CollectionConfig } from 'payload'

export const Frequencies: CollectionConfig = {
  slug: 'frequencies',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'frequency', 'category'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'frequency',
      type: 'number',
      required: true,
      admin: {
        description: 'Frecuencia en Hz',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'longDescription',
      type: 'richText',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '💪 Sanación Física', value: 'fisica' },
        { label: '💚 Bienestar Emocional', value: 'emocional' },
        { label: '✨ Sanación Espiritual', value: 'espiritual' },
        { label: '🔊 Sonidos de Ruido', value: 'ruido' },
        { label: '🧘 Meditación', value: 'meditacion' },
        { label: '😴 Sueño', value: 'sueno' },
        { label: '🎯 Concentración', value: 'concentracion' },
      ],
    },
    {
      name: 'benefits',
      type: 'array',
      fields: [
        {
          name: 'benefit',
          type: 'text',
        },
      ],
    },
    {
      name: 'audioFile',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'youtubeUrl',
      type: 'text',
      admin: {
        description: 'URL de YouTube con audio de esta frecuencia',
      },
    },
    {
      name: 'spotifyUrl',
      type: 'text',
    },
    {
      name: 'duration',
      type: 'text',
      admin: {
        description: 'Duración recomendada (ej: "15-30 minutos")',
      },
    },
    {
      name: 'color',
      type: 'text',
      admin: {
        description: 'Color asociado en hex (ej: #7C3AED)',
      },
    },
    {
      name: 'order',
      type: 'number',
      admin: {
        description: 'Orden de aparición',
        position: 'sidebar',
      },
    },
  ],
}
