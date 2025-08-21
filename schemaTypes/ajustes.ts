// schemas/ajustes.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'ajustes',
  title: 'Ajustes del Sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'facebookUrl',
      title: 'Enlace de Facebook',
      type: 'url',
      validation: (Rule) => Rule.uri({
        scheme: ['http', 'https']
      })
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Enlace de Instagram',
      type: 'url',
      validation: (Rule) => Rule.uri({
        scheme: ['http', 'https']
      })
    }),
    defineField({
      name: 'whatsappUrl',
      title: 'Enlace de WhatsApp',
      type: 'string',
      description: 'Ejemplo: https://wa.me/50377778888',
    }),
  ],
})