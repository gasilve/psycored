import type { CollectionConfig } from 'payload'
import { POINTS } from './Users'

export const ForumPosts: CollectionConfig = {
  slug: 'forum-posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'author', 'status', 'createdAt'],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req, id }) => {
      if (req.user?.role === 'admin' || req.user?.role === 'moderator') return true
      return { author: { equals: req.user?.id } }
    },
    delete: ({ req }) => req.user?.role === 'admin' || req.user?.role === 'moderator',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'forum-categories',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    // Estados
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: [
        { label: 'Activo', value: 'active' },
        { label: 'Cerrado', value: 'closed' },
        { label: 'Oculto', value: 'hidden' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'isPinned',
      type: 'checkbox',
      label: 'Fijado',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isAnnouncement',
      type: 'checkbox',
      label: 'Anuncio',
      admin: { position: 'sidebar' },
    },
    // Interacciones
    {
      name: 'likes',
      type: 'array',
      admin: { readOnly: true },
      fields: [
        {
          name: 'user',
          type: 'relationship',
          relationTo: 'users',
        },
        {
          name: 'createdAt',
          type: 'date',
        },
      ],
    },
    {
      name: 'bookmarks',
      type: 'array',
      admin: { readOnly: true },
      fields: [
        {
          name: 'user',
          type: 'relationship',
          relationTo: 'users',
        },
      ],
    },
    // Stats
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'views', type: 'number', defaultValue: 0 },
        { name: 'likesCount', type: 'number', defaultValue: 0 },
        { name: 'commentsCount', type: 'number', defaultValue: 0 },
      ],
    },
    // Edición
    {
      name: 'editedAt',
      type: 'date',
      admin: { readOnly: true },
    },
    {
      name: 'editReason',
      type: 'text',
      admin: { readOnly: true },
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation }) => {
        // Generar slug
        if (operation === 'create' && data.title && !data.slug) {
          data.slug = data.title
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
            + '-' + Date.now().toString(36)
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation === 'create' && doc.author) {
          const payload = req.payload
          
          // Dar puntos al autor
          try {
            const user = await payload.findByID({
              collection: 'users',
              id: typeof doc.author === 'string' ? doc.author : doc.author.id,
            })
            
            const isFirstPost = user.stats?.postsCount === 0
            const pointsToAdd = POINTS.POST_CREATE + (isFirstPost ? POINTS.FIRST_POST : 0)
            
            await payload.update({
              collection: 'users',
              id: user.id,
              data: {
                points: (user.points || 0) + pointsToAdd,
                stats: {
                  ...user.stats,
                  postsCount: (user.stats?.postsCount || 0) + 1,
                },
                // Badge de primer post
                ...(isFirstPost && {
                  badges: [
                    ...(user.badges || []),
                    { badge: 'primer_post', earnedAt: new Date().toISOString() },
                  ],
                }),
              },
            })
          } catch (error) {
            console.error('Error updating user points:', error)
          }
          
          // Actualizar stats de categoría
          try {
            const categoryId = typeof doc.category === 'string' ? doc.category : doc.category.id
            const category = await payload.findByID({
              collection: 'forum-categories',
              id: categoryId,
            })
            
            await payload.update({
              collection: 'forum-categories',
              id: categoryId,
              data: {
                stats: {
                  postsCount: (category.stats?.postsCount || 0) + 1,
                  lastPostAt: new Date().toISOString(),
                },
              },
            })
          } catch (error) {
            console.error('Error updating category stats:', error)
          }
        }
      },
    ],
  },
}
