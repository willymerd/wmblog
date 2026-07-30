import { defineType, defineField } from 'sanity';

export const tabsBlock = defineType({
  name: 'tabsBlock',
  title: 'Tabs Container',
  type: 'object',
  icon: () => '📑',
  fields: [
    defineField({
      name: 'tabs',
      title: 'Tabs',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Tab',
          fields: [
            {
              name: 'label',
              title: 'Tab Label',
              type: 'string',
              validation: (Rule) => Rule.required().max(30),
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Optional icon name for the tab',
              placeholder: 'home, user, settings',
            },
            {
              name: 'content',
              title: 'Tab Content',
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
                { type: 'codeBlock' },
              ],
              validation: (Rule) => Rule.min(1).warning('Tab content should not be empty'),
            },
          ],
          preview: {
            select: {
              label: 'label',
              content: 'content',
              icon: 'icon',
            },
            prepare(selection) {
              const { label, content, icon } = selection;
              const contentLength = content ? content.length : 0;
              const iconPrefix = icon ? `${icon} ` : '';
              
              return {
                title: `${iconPrefix}${label}`,
                subtitle: `${contentLength} content blocks`,
                media: () => '📄',
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(2).max(8),
    }),
    defineField({
      name: 'defaultTab',
      title: 'Default Active Tab',
      type: 'number',
      description: 'Which tab should be active by default (1-based index)',
      initialValue: 1,
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'style',
      title: 'Tab Style',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Pills', value: 'pills' },
          { title: 'Underline', value: 'underline' },
          { title: 'Bordered', value: 'bordered' },
        ],
      },
      initialValue: 'default',
    }),
    defineField({
      name: 'orientation',
      title: 'Tab Orientation',
      type: 'string',
      options: {
        list: [
          { title: 'Horizontal', value: 'horizontal' },
          { title: 'Vertical', value: 'vertical' },
        ],
      },
      initialValue: 'horizontal',
    }),
    defineField({
      name: 'allowKeyboardNavigation',
      title: 'Allow Keyboard Navigation',
      type: 'boolean',
      description: 'Enable arrow key navigation between tabs',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      tabs: 'tabs',
      style: 'style',
      orientation: 'orientation',
    },
    prepare(selection) {
      const { tabs, style, orientation } = selection;
      const tabCount = tabs ? tabs.length : 0;
      const tabLabels = tabs ? tabs.slice(0, 3).map((tab: any) => tab.label).join(' • ') : 'No tabs';
      const moreText = tabs && tabs.length > 3 ? ` +${tabs.length - 3} more` : '';
      
      return {
        title: `📑 Tabs (${tabCount} ${tabCount === 1 ? 'tab' : 'tabs'})`,
        subtitle: `${style} • ${orientation} • ${tabLabels}${moreText}`,
        media: () => '📑',
      };
    },
  },
});