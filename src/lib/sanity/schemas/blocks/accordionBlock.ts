import { defineType, defineField } from 'sanity';

export const accordionBlock = defineType({
  name: 'accordionBlock',
  title: 'Accordion/FAQ',
  type: 'object',
  icon: () => '📋',
  fields: [
    defineField({
      name: 'items',
      title: 'Accordion Items',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Accordion Item',
          fields: [
            {
              name: 'question',
              title: 'Question/Title',
              type: 'string',
              validation: (Rule) => Rule.required().max(200),
            },
            {
              name: 'answer',
              title: 'Answer/Content',
              type: 'array',
              of: [
                {
                  type: 'block',
                  styles: [
                    { title: 'Normal', value: 'normal' },
                    { title: 'H4', value: 'h4' },
                    { title: 'H5', value: 'h5' },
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
              validation: (Rule) => Rule.min(1).warning('Answer content should not be empty'),
            },
            {
              name: 'defaultOpen',
              title: 'Open by Default',
              type: 'boolean',
              description: 'Should this item be expanded by default?',
              initialValue: false,
            },
            {
              name: 'icon',
              title: 'Custom Icon',
              type: 'string',
              description: 'Optional custom icon for this item',
              placeholder: 'question, info, help',
            },
          ],
          preview: {
            select: {
              question: 'question',
              answer: 'answer',
              defaultOpen: 'defaultOpen',
            },
            prepare(selection) {
              const { question, answer, defaultOpen } = selection;
              const answerText = answer && answer[0] && answer[0].children 
                ? answer[0].children[0]?.text || 'No answer'
                : 'No answer';
              
              return {
                title: question || 'Untitled Question',
                subtitle: `${defaultOpen ? '📂 ' : '📁 '}${answerText.substring(0, 60)}${answerText.length > 60 ? '...' : ''}`,
                media: () => '❓',
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(20),
    }),
    defineField({
      name: 'allowMultiple',
      title: 'Allow Multiple Open',
      type: 'boolean',
      description: 'Allow multiple accordion items to be open at the same time',
      initialValue: false,
    }),
    defineField({
      name: 'style',
      title: 'Accordion Style',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Bordered', value: 'bordered' },
          { title: 'Separated', value: 'separated' },
          { title: 'Flush', value: 'flush' },
        ],
      },
      initialValue: 'default',
    }),
    defineField({
      name: 'iconPosition',
      title: 'Icon Position',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
      },
      initialValue: 'right',
    }),
    defineField({
      name: 'animationDuration',
      title: 'Animation Duration (ms)',
      type: 'number',
      description: 'Duration of expand/collapse animation',
      initialValue: 300,
      validation: (Rule) => Rule.min(0).max(1000),
    }),
    defineField({
      name: 'searchable',
      title: 'Enable Search',
      type: 'boolean',
      description: 'Add a search box to filter accordion items',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      items: 'items',
      style: 'style',
      allowMultiple: 'allowMultiple',
    },
    prepare(selection) {
      const { items, style, allowMultiple } = selection;
      const itemCount = items ? items.length : 0;
      const multipleText = allowMultiple ? 'Multiple open' : 'Single open';
      const firstQuestion = items && items[0] ? items[0].question : 'No questions';
      
      return {
        title: `📋 FAQ (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`,
        subtitle: `${style} • ${multipleText} • ${firstQuestion}${itemCount > 1 ? ` +${itemCount - 1} more` : ''}`,
        media: () => '📋',
      };
    },
  },
});