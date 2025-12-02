import type { CollectionConfig } from 'payload'

export const Music: CollectionConfig = {
  slug: 'music',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'artist', 'category', 'status'],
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
      name: 'artist',
      type: 'text',
      required: true,
    },
    {
      name: 'album',
      type: 'text',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    // Fuente
    {
      name: 'source',
      type: 'select',
      required: true,
      options: [
        { label: 'Spotify', value: 'spotify' },
        { label: 'YouTube', value: 'youtube' },
        { label: 'SoundCloud', value: 'soundcloud' },
        { label: 'Bandcamp', value: 'bandcamp' },
        { label: 'Archivo propio', value: 'self' },
        { label: 'Otro', value: 'other' },
      ],
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        description: 'URL de Spotify, YouTube, SoundCloud, etc.',
      },
    },
    {
      name: 'spotifyEmbed',
      type: 'text',
      admin: {
        description: 'ID de Spotify para embed (ej: 4iV5W9uYEdYUVa79Axb7Rh)',
        condition: (data, siblingData) => siblingData?.source === 'spotify',
      },
    },
    {
      name: 'audioFile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (data, siblingData) => siblingData?.source === 'self',
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '🧘 Ambient / Meditación', value: 'ambient' },
        { label: '🌀 Psicodélico', value: 'psicodelico' },
        { label: '🥁 Tribal / Étnico', value: 'tribal' },
        { label: '🎹 Electrónico', value: 'electronico' },
        { label: '🎸 Rock Psicodélico', value: 'rock-psicodelico' },
        { label: '🎺 Jazz', value: 'jazz' },
        { label: '🌍 World Music', value: 'world' },
        { label: '🔊 Frecuencias', value: 'frecuencias' },
        { label: '🌙 Downtempo', value: 'downtempo' },
        { label: '🎶 Mantras', value: 'mantras' },
        { label: '🌿 Nature Sounds', value: 'nature' },
        { label: '🎧 Otros', value: 'otros' },
      ],
    },
    {
      name: 'mood',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Relajante', value: 'relajante' },
        { label: 'Energizante', value: 'energizante' },
        { label: 'Introspectivo', value: 'introspectivo' },
        { label: 'Festivo', value: 'festivo' },
        { label: 'Ceremonial', value: 'ceremonial' },
        { label: 'Para dormir', value: 'dormir' },
        { label: 'Para meditar', value: 'meditar' },
        { label: 'Para trabajar', value: 'trabajar' },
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
    },
    {
      name: 'year',
      type: 'number',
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
        { name: 'plays', type: 'number', defaultValue: 0 },
        { name: 'likes', type: 'number', defaultValue: 0 },
        { name: 'saves', type: 'number', defaultValue: 0 },
      ],
    },
  ],
}
