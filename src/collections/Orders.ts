import type { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'buyer', 'status', 'total', 'createdAt'],
  },
  access: {
    read: ({ req }) => {
      if (req.user?.role === 'admin') return true
      // Comprador o vendedor pueden ver
      return {
        or: [
          { buyer: { equals: req.user?.id } },
          { 'items.seller': { equals: req.user?.id } },
        ],
      }
    },
    create: ({ req }) => !!req.user,
  },
  fields: [
    {
      name: 'orderNumber',
      type: 'text',
      required: true,
      unique: true,
      admin: { readOnly: true },
    },
    {
      name: 'buyer',
      type: 'relationship',
      relationTo: 'users',
      required: true,
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'product',
          type: 'relationship',
          relationTo: 'products',
          required: true,
        },
        {
          name: 'seller',
          type: 'relationship',
          relationTo: 'users',
          required: true,
        },
        {
          name: 'quantity',
          type: 'number',
          defaultValue: 1,
        },
        {
          name: 'price',
          type: 'number',
          required: true,
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'pending',
          options: [
            { label: 'Pendiente', value: 'pending' },
            { label: 'Confirmado', value: 'confirmed' },
            { label: 'Enviado', value: 'shipped' },
            { label: 'Entregado', value: 'delivered' },
            { label: 'Cancelado', value: 'cancelled' },
          ],
        },
      ],
    },
    // Totales
    {
      name: 'subtotal',
      type: 'number',
      required: true,
    },
    {
      name: 'shippingCost',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'discount',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'total',
      type: 'number',
      required: true,
    },
    // Pago
    {
      name: 'payment',
      type: 'group',
      fields: [
        {
          name: 'method',
          type: 'select',
          options: [
            { label: 'MercadoPago', value: 'mercadopago' },
            { label: 'Transferencia', value: 'transfer' },
            { label: 'Puntos', value: 'points' },
            { label: 'Trueque', value: 'trade' },
            { label: 'Efectivo', value: 'cash' },
          ],
        },
        {
          name: 'status',
          type: 'select',
          defaultValue: 'pending',
          options: [
            { label: 'Pendiente', value: 'pending' },
            { label: 'Procesando', value: 'processing' },
            { label: 'Pagado', value: 'paid' },
            { label: 'Fallido', value: 'failed' },
            { label: 'Reembolsado', value: 'refunded' },
          ],
        },
        { name: 'transactionId', type: 'text' },
        { name: 'paidAt', type: 'date' },
        { name: 'pointsUsed', type: 'number' },
      ],
    },
    // Envío
    {
      name: 'shipping',
      type: 'group',
      fields: [
        {
          name: 'method',
          type: 'select',
          options: [
            { label: 'Envío a domicilio', value: 'delivery' },
            { label: 'Retiro en persona', value: 'pickup' },
            { label: 'Digital', value: 'digital' },
          ],
        },
        {
          name: 'address',
          type: 'group',
          fields: [
            { name: 'fullName', type: 'text' },
            { name: 'street', type: 'text' },
            { name: 'city', type: 'text' },
            { name: 'province', type: 'text' },
            { name: 'postalCode', type: 'text' },
            { name: 'phone', type: 'text' },
            { name: 'notes', type: 'textarea' },
          ],
        },
        { name: 'trackingNumber', type: 'text' },
        { name: 'shippedAt', type: 'date' },
        { name: 'deliveredAt', type: 'date' },
      ],
    },
    // Estado general
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pendiente', value: 'pending' },
        { label: 'Pagado', value: 'paid' },
        { label: 'En proceso', value: 'processing' },
        { label: 'Enviado', value: 'shipped' },
        { label: 'Completado', value: 'completed' },
        { label: 'Cancelado', value: 'cancelled' },
        { label: 'Reembolsado', value: 'refunded' },
        { label: 'Disputa', value: 'dispute' },
      ],
      admin: { position: 'sidebar' },
    },
    // Notas
    {
      name: 'buyerNotes',
      type: 'textarea',
    },
    {
      name: 'internalNotes',
      type: 'textarea',
      admin: {
        description: 'Notas internas (no visibles para el comprador)',
      },
    },
    // Mensajes entre comprador y vendedor
    {
      name: 'messages',
      type: 'array',
      fields: [
        {
          name: 'from',
          type: 'relationship',
          relationTo: 'users',
        },
        {
          name: 'message',
          type: 'textarea',
        },
        {
          name: 'sentAt',
          type: 'date',
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation }) => {
        if (operation === 'create' && !data.orderNumber) {
          // Generar número de orden único
          data.orderNumber = 'PSY-' + Date.now().toString(36).toUpperCase()
        }
        return data
      },
    ],
  },
}
