// schemas/transmision.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'transmision',
  title: 'Transmisión',
  type: 'document',
  fields: [
    defineField({
      name: 'marca',
      title: 'Marca',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'modelo',
      title: 'Modelo',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ano', // Usamos 'ano' sin ñ para el nombre interno
      title: 'Año',
      type: 'number',
      validation: (Rule) => Rule.integer(),
    }),
    defineField({
      name: 'precio',
      title: 'Precio',
      type: 'string',
    }),
    defineField({
      name: 'condicion',
      title: 'Condición',
      type: 'string',
      options: {
        list: [
          {title: 'Nueva', value: 'nueva'},
          {title: 'Usada', value: 'usada'},
          {title: 'Reconstruida', value: 'reconstruida'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'foto',
      title: 'Foto',
      type: 'image',
      options: {
        hotspot: true, // Esto permite un mejor recorte de la imagen
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text', // Un campo de texto largo
      rows: 5,
    }),
    defineField({
        name: 'sku',
        title: 'SKU / Número de Parte',
        type: 'string',
    }),

    defineField({
  name: 'slug',
  title: 'Slug (URL Amigable)',
  type: 'slug',
  options: {
    source: 'marca', // Tomará el nombre de la marca como base
    maxLength: 96,
  },
  validation: (Rule) => Rule.required(),
}),

  ],
})