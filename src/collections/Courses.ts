import type { CollectionConfig } from 'payload'

export const Courses: CollectionConfig = {
  slug: 'courses',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'instructor', 'category', 'status', 'pricing.type'],
  },
  access: {
    read: ({ req }) => {
      if (req.user?.role === 'admin') return true
      return { status: { equals: 'published' } }
    },
    create: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.canCreateCourses
    },
    update: ({ req }) => {
      if (req.user?.role === 'admin') return true
      return { instructor: { equals: req.user?.id } }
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
      type: 'richText',
      required: true,
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      maxLength: 200,
      required: true,
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'promoVideo',
      type: 'text',
      admin: {
        description: 'URL de video promocional (YouTube/Vimeo)',
      },
    },
    {
      name: 'instructor',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '🛡️ Reducción de Daños', value: 'reduccion-danos' },
        { label: '💊 Sustancias', value: 'sustancias' },
        { label: '🍄 Cultivo', value: 'cultivo' },
        { label: '🧠 Salud Mental', value: 'salud-mental' },
        { label: '🧘 Tripsitting', value: 'tripsitting' },
        { label: '🌿 Fitoterapia', value: 'fitoterapia' },
        { label: '🧘 Meditación', value: 'meditacion' },
        { label: '🔬 Investigación', value: 'investigacion' },
      ],
    },
    {
      name: 'level',
      type: 'select',
      required: true,
      options: [
        { label: '🌱 Principiante', value: 'beginner' },
        { label: '🌿 Intermedio', value: 'intermediate' },
        { label: '🌳 Avanzado', value: 'advanced' },
      ],
    },
    {
      name: 'duration',
      type: 'text',
      admin: { description: 'Ej: "2 horas", "4 semanas"' },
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
    // Precio
    {
      name: 'pricing',
      type: 'group',
      fields: [
        {
          name: 'type',
          type: 'select',
          required: true,
          options: [
            { label: '🆓 Gratis', value: 'free' },
            { label: '💰 Pago', value: 'paid' },
            { label: '⭐ Con puntos', value: 'points' },
          ],
          defaultValue: 'free',
        },
        {
          name: 'price',
          type: 'number',
          admin: {
            condition: (data, siblingData) => siblingData?.type === 'paid',
            description: 'Precio en ARS',
          },
        },
        {
          name: 'originalPrice',
          type: 'number',
          admin: {
            condition: (data, siblingData) => siblingData?.type === 'paid',
            description: 'Precio original (para mostrar descuento)',
          },
        },
        {
          name: 'pointsCost',
          type: 'number',
          admin: {
            condition: (data, siblingData) => siblingData?.type === 'points',
            description: 'Costo en puntos',
          },
        },
      ],
    },
    // Lo que aprenderás
    {
      name: 'learningObjectives',
      type: 'array',
      label: 'Lo que aprenderás',
      fields: [
        { name: 'objective', type: 'text' },
      ],
    },
    // Requisitos
    {
      name: 'requirements',
      type: 'array',
      label: 'Requisitos previos',
      fields: [
        { name: 'requirement', type: 'text' },
      ],
    },
    // Módulos (referencia a Lessons)
    {
      name: 'modules',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'lessons',
          type: 'relationship',
          relationTo: 'lessons',
          hasMany: true,
        },
      ],
    },
    // Configuración
    {
      name: 'settings',
      type: 'group',
      fields: [
        {
          name: 'hasCertificate',
          type: 'checkbox',
          label: 'Otorga certificado',
        },
        {
          name: 'certificateTemplate',
          type: 'upload',
          relationTo: 'media',
          admin: {
            condition: (data, siblingData) => siblingData?.hasCertificate,
          },
        },
        {
          name: 'requiresQuiz',
          type: 'checkbox',
          label: 'Requiere aprobar quiz final',
        },
        {
          name: 'passingScore',
          type: 'number',
          defaultValue: 70,
          admin: {
            condition: (data, siblingData) => siblingData?.requiresQuiz,
            description: 'Porcentaje mínimo para aprobar',
          },
        },
        {
          name: 'allowReviews',
          type: 'checkbox',
          label: 'Permitir reseñas',
          defaultValue: true,
        },
      ],
    },
    // Estado
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      options: [
        { label: 'Borrador', value: 'draft' },
        { label: 'En revisión', value: 'pending' },
        { label: 'Publicado', value: 'published' },
        { label: 'Archivado', value: 'archived' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isOfficial',
      type: 'checkbox',
      label: 'Curso oficial de Psycored',
      admin: { position: 'sidebar' },
    },
    // Stats
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'enrollments', type: 'number', defaultValue: 0 },
        { name: 'completions', type: 'number', defaultValue: 0 },
        { name: 'avgRating', type: 'number', defaultValue: 0 },
        { name: 'totalRatings', type: 'number', defaultValue: 0 },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation }) => {
        if (operation === 'create' && data.title && !data.slug) {
          data.slug = data.title
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')
        }
        return data
      },
    ],
  },
}
