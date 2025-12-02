import type { CollectionConfig } from 'payload'

export const Resources: CollectionConfig = {
  slug: 'resources',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'country', 'isEmergency'],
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
      unique: true,
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: '🚑 Emergencias', value: 'emergencia' },
        { label: '🏥 Centro de Salud', value: 'centro-salud' },
        { label: '📞 Línea de Ayuda', value: 'linea-ayuda' },
        { label: '🧠 Salud Mental', value: 'salud-mental' },
        { label: '💊 Adicciones', value: 'adicciones' },
        { label: '⚖️ Legal', value: 'legal' },
        { label: '🏠 ONG / Asociación', value: 'ong' },
        { label: '🔬 Testing', value: 'testing' },
        { label: '📚 Información', value: 'informacion' },
      ],
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      maxLength: 200,
    },
    // Contacto
    {
      name: 'contact',
      type: 'group',
      fields: [
        {
          name: 'phone',
          type: 'text',
          admin: { description: 'Número principal' },
        },
        {
          name: 'alternativePhone',
          type: 'text',
        },
        {
          name: 'whatsapp',
          type: 'text',
        },
        {
          name: 'email',
          type: 'email',
        },
        {
          name: 'website',
          type: 'text',
        },
      ],
    },
    // Ubicación
    {
      name: 'location',
      type: 'group',
      fields: [
        {
          name: 'address',
          type: 'textarea',
        },
        {
          name: 'city',
          type: 'text',
        },
        {
          name: 'province',
          type: 'text',
        },
        {
          name: 'country',
          type: 'select',
          defaultValue: 'AR',
          options: [
            { label: '🇦🇷 Argentina', value: 'AR' },
            { label: '🇨🇱 Chile', value: 'CL' },
            { label: '🇺🇾 Uruguay', value: 'UY' },
            { label: '🇧🇷 Brasil', value: 'BR' },
            { label: '🇲🇽 México', value: 'MX' },
            { label: '🇨🇴 Colombia', value: 'CO' },
            { label: '🇪🇸 España', value: 'ES' },
            { label: '🌎 Latinoamérica', value: 'LATAM' },
            { label: '🌍 Internacional', value: 'INT' },
          ],
        },
        {
          name: 'googleMapsUrl',
          type: 'text',
        },
      ],
    },
    // Horarios
    {
      name: 'schedule',
      type: 'group',
      fields: [
        {
          name: 'is24Hours',
          type: 'checkbox',
          label: 'Atención 24 horas',
        },
        {
          name: 'hours',
          type: 'textarea',
          admin: {
            condition: (data, siblingData) => !siblingData?.is24Hours,
            description: 'Ej: Lunes a Viernes 9-18hs',
          },
        },
      ],
    },
    // Servicios
    {
      name: 'services',
      type: 'array',
      fields: [
        {
          name: 'service',
          type: 'text',
        },
      ],
    },
    {
      name: 'isEmergency',
      type: 'checkbox',
      label: 'Es servicio de emergencia',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFree',
      type: 'checkbox',
      label: 'Servicio gratuito',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isConfidential',
      type: 'checkbox',
      label: 'Confidencial / Anónimo',
      admin: { position: 'sidebar' },
    },
    {
      name: 'order',
      type: 'number',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
  ],
}
