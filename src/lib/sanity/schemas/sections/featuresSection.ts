import { defineType, defineField } from 'sanity';

export const featuresSection = defineType({
  name: 'featuresSection',
  title: 'Features Section',
  type: 'object',
  icon: () => '⭐',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Title',
      type: 'string',
    }),
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Feature',
          fields: [
            {
              name: 'title',
              title: 'Feature Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Feature Description',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Icon name or emoji',
              placeholder: 'check, star, heart, 🚀',
            },
            {
              name: 'image',
              title: 'Feature Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              fields: [
                {
                  name: 'alt',
                  type: 'string',
                  title: 'Alternative Text',
                },
              ],
            },
            {
              name: 'link',
              title: 'Feature Link',
              type: 'object',
              fields: [
                {
                  name: 'url',
                  title: 'URL',
                  type: 'url',
                },
                {
                  name: 'text',
                  title: 'Link Text',
                  type: 'string',
                  placeholder: 'Learn more',
                },
              ],
            },
            {
              name: 'highlighted',
              title: 'Highlighted Feature',
              type: 'boolean',
              description: 'Mark as featured/highlighted',
              initialValue: false,
            },
          ],
          preview: {
            select: {
              title: 'title',
              description: 'description',
              icon: 'icon',
              highlighted: 'highlighted',
              media: 'image',
            },
            prepare(selection) {
              const { title, description, icon, highlighted, media } = selection;
              const descPreview = description ? description.substring(0, 60) + '...' : '';
              
              return {
                title: `${highlighted ? '⭐ ' : ''}${title}`,
                subtitle: descPreview,
                media: media || (() => icon || '⭐'),
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(12),
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          { title: '2 Columns', value: 'grid-2' },
          { title: '3 Columns', value: 'grid-3' },
          { title: '4 Columns', value: 'grid-4' },
          { title: '6 Columns', value: 'grid-6' },
          { title: 'List View', value: 'list' },
          { title: 'Alternating', value: 'alternating' },
        ],
      },
      initialValue: 'grid-3',
    }),
    defineField({
      name: 'style',
      title: 'Feature Style',
      type: 'string',
      options: {
        list: [
          { title: 'Cards', value: 'cards' },
          { title: 'Minimal', value: 'minimal' },
          { title: 'Bordered', value: 'bordered' },
          { title: 'Icon Focus', value: 'iconFocus' },
        ],
      },
      initialValue: 'cards',
    }),
    defineField({
      name: 'showImages',
      title: 'Show Feature Images',
      type: 'boolean',
      description: 'Display feature images when available',
      initialValue: true,
    }),
    defineField({
      name: 'centerAlign',
      title: 'Center Align Content',
      type: 'boolean',
      description: 'Center align text and icons',
      initialValue: false,
    }),
    defineField({
      name: 'backgroundPattern',
      title: 'Background Pattern',
      type: 'string',
      options: {
        list: [
          { title: 'None', value: 'none' },
          { title: 'Dots', value: 'dots' },
          { title: 'Grid', value: 'grid' },
          { title: 'Waves', value: 'waves' },
        ],
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'cta',
      title: 'Section CTA',
      type: 'object',
      description: 'Optional call-to-action at the bottom of the section',
      fields: [
        {
          name: 'text',
          title: 'CTA Text',
          type: 'string',
        },
        {
          name: 'url',
          title: 'CTA URL',
          type: 'url',
        },
        {
          name: 'style',
          title: 'CTA Style',
          type: 'string',
          options: {
            list: [
              { title: 'Primary', value: 'primary' },
              { title: 'Secondary', value: 'secondary' },
              { title: 'Outline', value: 'outline' },
            ],
          },
          initialValue: 'primary',
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      features: 'features',
      layout: 'layout',
      style: 'style',
    },
    prepare(selection) {
      const { title, features, layout, style } = selection;
      const featureCount = features ? features.length : 0;
      const displayTitle = title || 'Features Section';
      
      return {
        title: displayTitle,
        subtitle: `${featureCount} features • ${layout} • ${style}`,
        media: () => '⭐',
      };
    },
  },
});