import type { CollectionConfig } from 'payload'

// Sistema de niveles
const LEVELS = [
  { points: 0, name: 'Curioso', icon: '🌱' },
  { points: 100, name: 'Buscador', icon: '🔍' },
  { points: 500, name: 'Explorador', icon: '🧭' },
  { points: 1500, name: 'Conocedor', icon: '📚' },
  { points: 3000, name: 'Guía', icon: '🦉' },
  { points: 6000, name: 'Sabio', icon: '🧙' },
  { points: 10000, name: 'Chamán', icon: '✨' },
]

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'username',
    defaultColumns: ['username', 'email', 'role', 'points', 'level'],
  },
  fields: [
    {
      name: 'username',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'bio',
      type: 'textarea',
      maxLength: 500,
    },
    // Rol
    {
      name: 'role',
      type: 'select',
      defaultValue: 'user',
      options: [
        { label: 'Usuario', value: 'user' },
        { label: 'Moderador', value: 'moderator' },
        { label: 'Instructor', value: 'instructor' },
        { label: 'Admin', value: 'admin' },
      ],
      access: {
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
    // Gamificación
    {
      name: 'points',
      type: 'number',
      defaultValue: 0,
      admin: { 
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'level',
      type: 'text',
      defaultValue: 'Curioso',
      admin: { 
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'badges',
      type: 'array',
      admin: { readOnly: true },
      fields: [
        {
          name: 'badge',
          type: 'select',
          options: [
            { label: '🎉 Primer Post', value: 'primer_post' },
            { label: '🤝 Ayudante', value: 'ayudante' },
            { label: '📖 Bibliotecario', value: 'bibliotecario' },
            { label: '🎓 Mentor', value: 'mentor' },
            { label: '🛡️ Guardián', value: 'guardian' },
            { label: '⭐ Destacado', value: 'destacado' },
            { label: '🎵 Melómano', value: 'melomano' },
            { label: '🎬 Cinéfilo', value: 'cinefilo' },
            { label: '📝 Escritor', value: 'escritor' },
            { label: '🏆 Completador', value: 'completador' },
          ],
        },
        {
          name: 'earnedAt',
          type: 'date',
        },
      ],
    },
    // Permisos especiales
    {
      name: 'canCreateCourses',
      type: 'checkbox',
      label: 'Puede crear cursos',
      defaultValue: false,
      access: {
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
    {
      name: 'canSellProducts',
      type: 'checkbox',
      label: 'Puede vender en marketplace',
      defaultValue: false,
      access: {
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
    {
      name: 'isVerified',
      type: 'checkbox',
      label: 'Verificado',
      defaultValue: false,
      admin: { position: 'sidebar' },
      access: {
        update: ({ req }) => req.user?.role === 'admin',
      },
    },
    // Perfil de instructor
    {
      name: 'instructorProfile',
      type: 'group',
      admin: {
        condition: (data) => data?.canCreateCourses || data?.role === 'instructor',
      },
      fields: [
        {
          name: 'specialties',
          type: 'array',
          fields: [{ name: 'specialty', type: 'text' }],
        },
        {
          name: 'longBio',
          type: 'richText',
        },
      ],
    },
    // Social
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'twitter', type: 'text' },
        { name: 'website', type: 'text' },
      ],
    },
    // Estadísticas
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'postsCount', type: 'number', defaultValue: 0 },
        { name: 'commentsCount', type: 'number', defaultValue: 0 },
        { name: 'likesReceived', type: 'number', defaultValue: 0 },
        { name: 'coursesCompleted', type: 'number', defaultValue: 0 },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data }) => {
        // Calcular nivel basado en puntos
        if (data.points !== undefined) {
          const level = LEVELS.reduce((acc, lvl) => {
            if (data.points >= lvl.points) return lvl
            return acc
          }, LEVELS[0])
          data.level = `${level.icon} ${level.name}`
        }
        return data
      },
    ],
  },
}

// Función helper para dar puntos
export const POINTS = {
  POST_CREATE: 10,
  COMMENT_CREATE: 5,
  RECEIVE_LIKE: 2,
  HELPFUL_ANSWER: 15,
  SHARE_RESOURCE: 20,
  COMPLETE_COURSE: 100,
  CREATE_COURSE: 200,
  FIRST_POST: 50,
  DAILY_LOGIN: 5,
}
