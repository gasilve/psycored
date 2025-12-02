import type { CollectionConfig } from 'payload'
import { POINTS } from './Users'

export const ForumComments: CollectionConfig = {
  slug: 'forum-comments',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['post', 'author', 'createdAt', 'status'],
  },
  access: {
    read: () => true,
    create: ({ req }) => !!req.user,
    update: ({ req }) => {
      if (req.user?.role === 'admin' || req.user?.role === 'moderator') return true
      return { author: { equals: req.user?.id } }
    },
    delete: ({ req }) => req.user?.role === 'admin' || req.user?.role === 'moderator',
  },
  fields: [
    {
      name: 'post',
      type: 'relationship',
      relationTo: 'forum-posts',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'parentComment',
      type: 'relationship',
      relationTo: 'forum-comments',
      admin: {
        description: 'Si es respuesta a otro comentario',
      },
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: [
        { label: 'Activo', value: 'active' },
        { label: 'Oculto', value: 'hidden' },
        { label: 'Eliminado', value: 'deleted' },
      ],
    },
    // Likes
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
      ],
    },
    {
      name: 'likesCount',
      type: 'number',
      defaultValue: 0,
      admin: { readOnly: true },
    },
    // Marcar como útil
    {
      name: 'isHelpful',
      type: 'checkbox',
      label: 'Marcado como útil por el autor del post',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isBestAnswer',
      type: 'checkbox',
      label: 'Mejor respuesta',
      admin: { position: 'sidebar' },
    },
    // Edición
    {
      name: 'editedAt',
      type: 'date',
      admin: { readOnly: true },
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation === 'create') {
          const payload = req.payload
          
          // Dar puntos al autor
          try {
            const authorId = typeof doc.author === 'string' ? doc.author : doc.author.id
            const user = await payload.findByID({
              collection: 'users',
              id: authorId,
            })
            
            await payload.update({
              collection: 'users',
              id: authorId,
              data: {
                points: (user.points || 0) + POINTS.COMMENT_CREATE,
                stats: {
                  ...user.stats,
                  commentsCount: (user.stats?.commentsCount || 0) + 1,
                },
              },
            })
          } catch (error) {
            console.error('Error updating user points:', error)
          }
          
          // Actualizar contador de comentarios del post
          try {
            const postId = typeof doc.post === 'string' ? doc.post : doc.post.id
            const post = await payload.findByID({
              collection: 'forum-posts',
              id: postId,
            })
            
            await payload.update({
              collection: 'forum-posts',
              id: postId,
              data: {
                stats: {
                  ...post.stats,
                  commentsCount: (post.stats?.commentsCount || 0) + 1,
                },
              },
            })
          } catch (error) {
            console.error('Error updating post stats:', error)
          }
        }
        
        // Si se marca como mejor respuesta, dar puntos extra
        if (doc.isBestAnswer && operation === 'update') {
          try {
            const authorId = typeof doc.author === 'string' ? doc.author : doc.author.id
            const user = await req.payload.findByID({
              collection: 'users',
              id: authorId,
            })
            
            await req.payload.update({
              collection: 'users',
              id: authorId,
              data: {
                points: (user.points || 0) + POINTS.HELPFUL_ANSWER,
              },
            })
          } catch (error) {
            console.error('Error giving helpful answer points:', error)
          }
        }
      },
    ],
  },
}
