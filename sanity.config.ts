import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schema} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'transmisiones-sv',

  projectId: 'xr5j5141', // Ya tienes tu ID aquí, ¡excelente!
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Contenido')
          .items([
            S.listItem()
              .title('Ajustes del Sitio')
              .id('siteSettings')
              .child(
                S.document()
                  .schemaType('ajustes')
                  .documentId('siteSettings')
              ),
            S.divider(),
            // Filtramos los tipos de documentos para ocultar 'ajustes' de la lista principal
            ...S.documentTypeListItems().filter(
              (listItem) => !['ajustes'].includes(listItem.getId()!)
            ),
          ]),
    }),
    visionTool(),
  ],

  schema,
})