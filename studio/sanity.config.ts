import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from '../src/lib/sanity/schemas'

// Import custom styles
import './src/styles/custom-studio.css'

export default defineConfig({
  name: 'wmblog-cms',
  title: '✨ WMBlog CMS',
  projectId: 'i3ty8qoa',
  dataset: 'production',
  
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content Management')
          .items([
            // Content Section
            S.listItem()
              .title('Blog Posts')
              .icon(() => '📝')
              .child(
                S.documentTypeList('post')
                  .title('Blog Posts')
                  .defaultOrdering([{field: '_createdAt', direction: 'desc'}])
              ),
            
            S.listItem()
              .title('Landing Pages')
              .icon(() => '🚀')
              .child(
                S.documentTypeList('landingPage')
                  .title('Landing Pages')
              ),
            
            S.divider(),
            
            // People & Organization
            S.listItem()
              .title('Authors')
              .icon(() => '👤')
              .child(
                S.documentTypeList('author')
                  .title('Authors')
              ),
            
            S.listItem()
              .title('Categories')
              .icon(() => '🏷️')
              .child(
                S.documentTypeList('category')
                  .title('Categories')
              ),
            
            S.divider(),
            
            // Settings & Configuration
            S.listItem()
              .title('Site Settings')
              .icon(() => '⚙️')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Site Settings')
              ),
          ]),
    }),
    visionTool({
      title: 'GROQ Playground'
    }),
  ],
  
  schema: {
    types: schemaTypes,
  },
})
