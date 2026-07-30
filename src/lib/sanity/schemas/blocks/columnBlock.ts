import { defineType, defineField } from 'sanity';

export const columnBlock = defineType({
  name: 'columnBlock',
  title: 'Column Layout',
  type: 'object',
  icon: () => '📊',
  fields: [
    defineField({
      name: 'columns',
      title: 'Number of Columns',
      type: 'number',
      options: {
        list: [
          { title: '2 Columns', value: 2 },
          { title: '3 Columns', value: 3 },
          { title: '4 Columns', value: 4 },
        ],
      },
      initialValue: 2,
      validation: (Rule) => Rule.required().min(2).max(4),
    }),
    defineField({
      name: 'content',
      title: 'Column Content',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H1', value: 'h1' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'H4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bullet', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
              { title: 'Code', value: 'code' },
            ],
            annotations: [
              {
                title: 'URL',
                name: 'link',
                type: 'object',
                fields: [
                  {
                    title: 'URL',
                    name: 'href',
                    type: 'url',
                  },
                ],
              },
            ],
          },
        },
        { type: 'image' },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'gap',
      title: 'Column Gap',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'alignment',
      title: 'Vertical Alignment',
      type: 'string',
      options: {
        list: [
          { title: 'Top', value: 'top' },
          { title: 'Center', value: 'center' },
          { title: 'Bottom', value: 'bottom' },
        ],
      },
      initialValue: 'top',
    }),
  ],
  preview: {
    select: {
      columns: 'columns',
      content: 'content',
    },
    prepare(selection) {
      const { columns, content } = selection;
      const contentLength = content ? content.length : 0;
      return {
        title: `${columns} Column Layout`,
        subtitle: `${contentLength} content blocks`,
        media: () => '📊',
      };
    },
  },
});