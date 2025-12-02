import type { CollectionConfig } from 'payload'

export const Lessons: CollectionConfig = {
  slug: 'lessons',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'duration'],
  },
  access: {
    read: ({ req }) => {
      // Solo usuarios inscritos o admins pueden ver lecciones
      // (La lógica real se haría en el frontend verificando enrollment)
      return true
    },
    create: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.canCreateCourses
    },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: '📹 Video', value: 'video' },
        { label: '📝 Texto', value: 'text' },
        { label: '🎧 Audio', value: 'audio' },
        { label: '📋 Quiz', value: 'quiz' },
        { label: '📁 Descargable', value: 'download' },
        { label: '🔗 Link externo', value: 'link' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
    },
    // Contenido según tipo
    {
      name: 'textContent',
      type: 'richText',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'text',
      },
    },
    {
      name: 'videoUrl',
      type: 'text',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'video',
        description: 'URL de YouTube, Vimeo, o video propio',
      },
    },
    {
      name: 'videoFile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'video',
        description: 'O subir video directamente',
      },
    },
    {
      name: 'audioFile',
      type: 'upload',
      relationTo: 'media',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'audio',
      },
    },
    {
      name: 'downloadFiles',
      type: 'array',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'download',
      },
      fields: [
        {
          name: 'file',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'label',
          type: 'text',
        },
      ],
    },
    {
      name: 'externalLink',
      type: 'text',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'link',
      },
    },
    // Quiz
    {
      name: 'quiz',
      type: 'group',
      admin: {
        condition: (data, siblingData) => siblingData?.type === 'quiz',
      },
      fields: [
        {
          name: 'questions',
          type: 'array',
          fields: [
            {
              name: 'question',
              type: 'text',
              required: true,
            },
            {
              name: 'questionType',
              type: 'select',
              options: [
                { label: 'Opción múltiple', value: 'multiple' },
                { label: 'Verdadero/Falso', value: 'boolean' },
                { label: 'Respuesta corta', value: 'short' },
              ],
              defaultValue: 'multiple',
            },
            {
              name: 'options',
              type: 'array',
              admin: {
                condition: (data, siblingData) => 
                  siblingData?.questionType === 'multiple',
              },
              fields: [
                { name: 'text', type: 'text', required: true },
                { name: 'isCorrect', type: 'checkbox' },
              ],
            },
            {
              name: 'correctAnswer',
              type: 'text',
              admin: {
                condition: (data, siblingData) => 
                  siblingData?.questionType === 'short',
                description: 'Respuesta correcta para validación',
              },
            },
            {
              name: 'explanation',
              type: 'textarea',
              admin: {
                description: 'Explicación que se muestra después de responder',
              },
            },
          ],
        },
        {
          name: 'passingScore',
          type: 'number',
          defaultValue: 70,
          admin: {
            description: 'Porcentaje mínimo para aprobar',
          },
        },
        {
          name: 'maxAttempts',
          type: 'number',
          defaultValue: 3,
          admin: {
            description: '0 = intentos ilimitados',
          },
        },
      ],
    },
    {
      name: 'duration',
      type: 'number',
      admin: {
        description: 'Duración en minutos',
      },
    },
    {
      name: 'isFree',
      type: 'checkbox',
      label: 'Lección gratuita (preview)',
      admin: {
        description: 'Visible sin estar inscrito',
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      type: 'number',
      admin: { position: 'sidebar' },
    },
    // Recursos adicionales
    {
      name: 'resources',
      type: 'array',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'url', type: 'text' },
        { name: 'file', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
