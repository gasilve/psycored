import type { CollectionConfig } from 'payload'

export const Books: CollectionConfig = {
  slug: 'books',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'category', 'hasFile'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'author',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      maxLength: 300,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '🔮 Chamanismo', value: 'chamanismo' },
        { label: '🍄 Hongos', value: 'hongos' },
        { label: '🌈 Psicodelia', value: 'psicodelia' },
        { label: '🌿 Fitoterapia', value: 'fitoterapia' },
        { label: '🧠 Neurociencia', value: 'neurociencia' },
        { label: '📜 Filosofía', value: 'filosofia' },
        { label: '🧘 Meditación', value: 'meditacion' },
        { label: '💊 Farmacología', value: 'farmacologia' },
        { label: '📚 Historia', value: 'historia' },
        { label: '🎭 Cultura', value: 'cultura' },
      ],
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'pdfFile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Archivo PDF del libro (si está disponible gratuitamente)',
      },
    },
    {
      name: 'epubFile',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'externalLink',
      type: 'text',
      admin: {
        description: 'Link externo para compra o descarga',
      },
    },
    {
      name: 'year',
      type: 'number',
      admin: {
        description: 'Año de publicación',
      },
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'es',
      options: [
        { label: 'Español', value: 'es' },
        { label: 'English', value: 'en' },
        { label: 'Português', value: 'pt' },
      ],
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      label: 'Destacado',
      admin: { position: 'sidebar' },
    },
    {
      name: 'addedBy',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
    },
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'views', type: 'number', defaultValue: 0 },
        { name: 'downloads', type: 'number', defaultValue: 0 },
      ],
    },
  ],
}
