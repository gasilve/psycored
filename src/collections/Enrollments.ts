import type { CollectionConfig } from 'payload'
import { POINTS } from './Users'

export const Enrollments: CollectionConfig = {
  slug: 'enrollments',
  admin: {
    useAsTitle: 'id',
    defaultColumns: ['user', 'course', 'status', 'progress.percentage', 'createdAt'],
  },
  access: {
    read: ({ req }) => {
      if (req.user?.role === 'admin') return true
      return { user: { equals: req.user?.id } }
    },
    create: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'course',
      type: 'relationship',
      relationTo: 'courses',
      required: true,
    },
    {
      name: 'enrolledAt',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
    },
    // Progreso
    {
      name: 'progress',
      type: 'group',
      fields: [
        {
          name: 'completedLessons',
          type: 'array',
          fields: [
            { name: 'lessonId', type: 'text' },
            { name: 'completedAt', type: 'date' },
          ],
        },
        {
          name: 'percentage',
          type: 'number',
          defaultValue: 0,
        },
        {
          name: 'lastAccessedAt',
          type: 'date',
        },
        {
          name: 'lastLessonId',
          type: 'text',
        },
      ],
    },
    // Resultados de quizzes
    {
      name: 'quizResults',
      type: 'array',
      fields: [
        { name: 'lessonId', type: 'text' },
        { name: 'score', type: 'number' },
        { name: 'attempts', type: 'number', defaultValue: 1 },
        { name: 'passed', type: 'checkbox' },
        { name: 'completedAt', type: 'date' },
      ],
    },
    // Estado
    {
      name: 'status',
      type: 'select',
      defaultValue: 'active',
      options: [
        { label: 'Activo', value: 'active' },
        { label: 'Completado', value: 'completed' },
        { label: 'Abandonado', value: 'abandoned' },
        { label: 'Expirado', value: 'expired' },
      ],
    },
    // Certificado
    {
      name: 'certificate',
      type: 'group',
      fields: [
        { name: 'issued', type: 'checkbox' },
        { name: 'issuedAt', type: 'date' },
        { name: 'certificateId', type: 'text' },
        { name: 'certificateUrl', type: 'text' },
      ],
    },
    // Reseña
    {
      name: 'review',
      type: 'group',
      fields: [
        {
          name: 'rating',
          type: 'number',
          min: 1,
          max: 5,
        },
        {
          name: 'comment',
          type: 'textarea',
        },
        {
          name: 'reviewedAt',
          type: 'date',
        },
        {
          name: 'isPublic',
          type: 'checkbox',
          defaultValue: true,
        },
      ],
    },
    // Pago (si aplica)
    {
      name: 'payment',
      type: 'group',
      fields: [
        {
          name: 'method',
          type: 'select',
          options: [
            { label: 'Gratis', value: 'free' },
            { label: 'Puntos', value: 'points' },
            { label: 'MercadoPago', value: 'mercadopago' },
            { label: 'Transferencia', value: 'transfer' },
          ],
        },
        { name: 'amount', type: 'number' },
        { name: 'pointsSpent', type: 'number' },
        { name: 'transactionId', type: 'text' },
        { name: 'paidAt', type: 'date' },
      ],
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, previousDoc, req }) => {
        // Cuando se completa el curso
        if (
          doc.status === 'completed' && 
          previousDoc?.status !== 'completed'
        ) {
          const payload = req.payload
          
          try {
            const userId = typeof doc.user === 'string' ? doc.user : doc.user.id
            const user = await payload.findByID({
              collection: 'users',
              id: userId,
            })
            
            // Dar puntos
            await payload.update({
              collection: 'users',
              id: userId,
              data: {
                points: (user.points || 0) + POINTS.COMPLETE_COURSE,
                stats: {
                  ...user.stats,
                  coursesCompleted: (user.stats?.coursesCompleted || 0) + 1,
                },
                // Badge de completador si es el primero
                ...((user.stats?.coursesCompleted || 0) === 0 && {
                  badges: [
                    ...(user.badges || []),
                    { badge: 'completador', earnedAt: new Date().toISOString() },
                  ],
                }),
              },
            })
            
            // Actualizar stats del curso
            const courseId = typeof doc.course === 'string' ? doc.course : doc.course.id
            const course = await payload.findByID({
              collection: 'courses',
              id: courseId,
            })
            
            await payload.update({
              collection: 'courses',
              id: courseId,
              data: {
                stats: {
                  ...course.stats,
                  completions: (course.stats?.completions || 0) + 1,
                },
              },
            })
          } catch (error) {
            console.error('Error updating completion stats:', error)
          }
        }
        
        // Actualizar enrollments count cuando se crea
        if (operation === 'create') {
          try {
            const courseId = typeof doc.course === 'string' ? doc.course : doc.course.id
            const course = await req.payload.findByID({
              collection: 'courses',
              id: courseId,
            })
            
            await req.payload.update({
              collection: 'courses',
              id: courseId,
              data: {
                stats: {
                  ...course.stats,
                  enrollments: (course.stats?.enrollments || 0) + 1,
                },
              },
            })
          } catch (error) {
            console.error('Error updating enrollment count:', error)
          }
        }
      },
    ],
  },
}
