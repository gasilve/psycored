import type { CollectionConfig } from 'payload'

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'source', 'status'],
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return { status: { equals: 'published' } }
    },
    create: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.role === 'moderator' || req.user?.isVerified
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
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
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
    },
    // Fuente del video
    {
      name: 'source',
      type: 'select',
      required: true,
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'Vimeo', value: 'vimeo' },
        { label: 'Archivo propio', value: 'self' },
        { label: 'Otro', value: 'other' },
      ],
    },
    {
      name: 'videoUrl',
      type: 'text',
      required: true,
      admin: {
        description: 'URL del video (YouTube, Vimeo) o embed',
      },
    },
    {
      name: 'videoFile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (data, siblingData) => siblingData?.source === 'self',
        description: 'Subir video directamente',
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '📚 Documentales', value: 'documentales' },
        { label: '🎓 Educativo', value: 'educativo' },
        { label: '🎤 Conferencias', value: 'conferencias' },
        { label: '🎙️ Entrevistas', value: 'entrevistas' },
        { label: '🧘 Meditación', value: 'meditacion' },
        { label: '🌿 Plantas', value: 'plantas' },
        { label: '🧠 Neurociencia', value: 'neurociencia' },
        { label: '🔮 Experiencias', value: 'experiencias' },
        { label: '🎵 Música', value: 'musica' },
        { label: '📰 Noticias', value: 'noticias' },
      ],
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    {
      name: 'duration',
      type: 'text',
      admin: {
        description: 'Duración (ej: "1:23:45" o "45 min")',
      },
    },
    {
      name: 'language',
      type: 'select',
      defaultValue: 'es',
      options: [
        { label: 'Español', value: 'es' },
        { label: 'English', value: 'en' },
        { label: 'Portugués', value: 'pt' },
        { label: 'Subtitulado ES', value: 'sub-es' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pendiente', value: 'pending' },
        { label: 'Publicado', value: 'published' },
        { label: 'Rechazado', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'addedBy',
      type: 'relationship',
      relationTo: 'users',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      admin: { position: 'sidebar' },
    },
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'views', type: 'number', defaultValue: 0 },
        { name: 'likes', type: 'number', defaultValue: 0 },
        { name: 'saves', type: 'number', defaultValue: 0 },
      ],
    },
  ],
}
