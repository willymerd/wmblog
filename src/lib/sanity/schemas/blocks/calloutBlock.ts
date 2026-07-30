import { defineType, defineField } from 'sanity';

export const calloutBlock = defineType({
  name: 'calloutBlock',
  title: 'Callout Box',
  type: 'object',
  icon: () => '💡',
  fields: [
    defineField({
      name: 'style',
      title: 'Callout Style',
      type: 'string',
      options: {
        list: [
          { title: 'Info (Blue)', value: 'info' },
          { title: 'Warning (Yellow)', value: 'warning' },
          { title: 'Success (Green)', value: 'success' },
          { title: 'Error (Red)', value: 'error' },
        ],
        layout: 'radio',
      },
      initialValue: 'info',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Optional icon name (e.g., "info", "warning", "check", "x")',
      placeholder: 'info',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Optional title for the callout',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H4', value: 'h4' },
            { title: 'H5', value: 'h5' },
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
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'dismissible',
      title: 'Dismissible',
      type: 'boolean',
      description: 'Allow users to close this callout',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      style: 'style',
      title: 'title',
      content: 'content',
      icon: 'icon',
    },
    prepare(selection) {
      const { style, title, content, icon } = selection;
      const contentText = content && content[0] && content[0].children 
        ? content[0].children[0]?.text || 'No content'
        : 'No content';
      
      const styleEmojis = {
        info: '💙',
        warning: '⚠️',
        success: '✅',
        error: '❌',
      };

      const styleColors = {
        info: '#3b82f6',
        warning: '#f59e0b',
        success: '#10b981',
        error: '#ef4444',
      };

      return {
        title: `${styleEmojis[style as keyof typeof styleEmojis] || '💡'} ${title || `${style.charAt(0).toUpperCase() + style.slice(1)} Callout`}`,
        subtitle: `${contentText.substring(0, 80)}${contentText.length > 80 ? '...' : ''}`,
        media: () => styleEmojis[style as keyof typeof styleEmojis] || '💡',
      };
    },
  },
});