import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'seller', 'category', 'price', 'status'],
  },
  access: {
    read: ({ req }) => {
      if (req.user?.role === 'admin') return true
      return { status: { equals: 'active' } }
    },
    create: ({ req }) => {
      return req.user?.role === 'admin' || req.user?.canSellProducts
    },
    update: ({ req }) => {
      if (req.user?.role === 'admin') return true
      return { seller: { equals: req.user?.id } }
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
    },
    {
      name: 'images',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 10,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'seller',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: '📚 Libros', value: 'libros' },
        { label: '🎨 Arte', value: 'arte' },
        { label: '👕 Ropa / Merch', value: 'ropa' },
        { label: '🧘 Accesorios', value: 'accesorios' },
        { label: '🌿 Semillas', value: 'semillas' },
        { label: '🧪 Kits de Testing', value: 'testing' },
        { label: '🎵 Música', value: 'musica' },
        { label: '💻 Digital', value: 'digital' },
        { label: '🔧 Herramientas', value: 'herramientas' },
        { label: '📦 Otros', value: 'otros' },
      ],
    },
    {
      name: 'productType',
      type: 'select',
      required: true,
      options: [
        { label: 'Físico', value: 'physical' },
        { label: 'Digital', value: 'digital' },
        { label: 'Servicio', value: 'service' },
      ],
    },
    // Precio
    {
      name: 'pricing',
      type: 'group',
      fields: [
        {
          name: 'price',
          type: 'number',
          required: true,
          admin: { description: 'Precio en ARS' },
        },
        {
          name: 'originalPrice',
          type: 'number',
          admin: { description: 'Precio original (para descuentos)' },
        },
        {
          name: 'acceptsPoints',
          type: 'checkbox',
          label: 'Acepta pago con puntos',
        },
        {
          name: 'pointsPrice',
          type: 'number',
          admin: {
            condition: (data, siblingData) => siblingData?.acceptsPoints,
          },
        },
        {
          name: 'acceptsTrade',
          type: 'checkbox',
          label: 'Acepta trueque',
        },
        {
          name: 'tradeDescription',
          type: 'textarea',
          admin: {
            condition: (data, siblingData) => siblingData?.acceptsTrade,
            description: '¿Qué aceptarías a cambio?',
          },
        },
      ],
    },
    // Stock (para físicos)
    {
      name: 'stock',
      type: 'group',
      admin: {
        condition: (data) => data?.productType === 'physical',
      },
      fields: [
        {
          name: 'quantity',
          type: 'number',
          defaultValue: 1,
        },
        {
          name: 'unlimited',
          type: 'checkbox',
          label: 'Stock ilimitado',
        },
      ],
    },
    // Envío
    {
      name: 'shipping',
      type: 'group',
      admin: {
        condition: (data) => data?.productType === 'physical',
      },
      fields: [
        {
          name: 'freeShipping',
          type: 'checkbox',
          label: 'Envío gratis',
        },
        {
          name: 'shippingCost',
          type: 'number',
          admin: {
            condition: (data, siblingData) => !siblingData?.freeShipping,
          },
        },
        {
          name: 'localPickup',
          type: 'checkbox',
          label: 'Retiro en persona',
        },
        {
          name: 'pickupLocation',
          type: 'text',
          admin: {
            condition: (data, siblingData) => siblingData?.localPickup,
          },
        },
        {
          name: 'shipsTo',
          type: 'select',
          hasMany: true,
          options: [
            { label: 'CABA', value: 'caba' },
            { label: 'GBA', value: 'gba' },
            { label: 'Argentina', value: 'argentina' },
            { label: 'Latinoamérica', value: 'latam' },
            { label: 'Internacional', value: 'international' },
          ],
        },
      ],
    },
    // Digital
    {
      name: 'digitalFiles',
      type: 'array',
      admin: {
        condition: (data) => data?.productType === 'digital',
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
    // Tags
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text' }],
    },
    // Estado
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pendiente', value: 'pending' },
        { label: 'Activo', value: 'active' },
        { label: 'Pausado', value: 'paused' },
        { label: 'Vendido', value: 'sold' },
        { label: 'Rechazado', value: 'rejected' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFeatured',
      type: 'checkbox',
      admin: { position: 'sidebar' },
    },
    // Stats
    {
      name: 'stats',
      type: 'group',
      admin: { readOnly: true },
      fields: [
        { name: 'views', type: 'number', defaultValue: 0 },
        { name: 'saves', type: 'number', defaultValue: 0 },
        { name: 'inquiries', type: 'number', defaultValue: 0 },
        { name: 'sales', type: 'number', defaultValue: 0 },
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
            + '-' + Date.now().toString(36)
        }
        return data
      },
    ],
  },
}
