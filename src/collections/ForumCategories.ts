import type { CollectionConfig } from 'payload'

export const ForumCategories: CollectionConfig = {
  slug: 'forum-categories',
  admin: {
    useAsTitle: 'name',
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
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'icon',
      type: 'text',
      admin: {
        description: 'Emoji o nombre de ícono',
      },
    },
    {
      name: 'color',
      type: 'text',
      admin: {
        description: 'Color en hex (ej: #7C3AED)',
      },
    },
    {
      name: 'order',
      type: 'number',
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'postsCount', type: 'number', defaultValue: 0 },
        { name: 'lastPostAt', type: 'date' },
      ],
    },
  ],
}
