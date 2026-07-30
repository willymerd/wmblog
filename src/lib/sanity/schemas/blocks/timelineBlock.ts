import { defineType, defineField } from 'sanity';

export const timelineBlock = defineType({
  name: 'timelineBlock',
  title: 'Timeline/Process',
  type: 'object',
  icon: () => '📅',
  fields: [
    defineField({
      name: 'title',
      title: 'Timeline Title',
      type: 'string',
      description: 'Optional title for the timeline',
    }),
    defineField({
      name: 'steps',
      title: 'Timeline Steps',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Timeline Step',
          fields: [
            {
              name: 'title',
              title: 'Step Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Description',
              type: 'array',
              of: [
                {
                  type: 'block',
                  styles: [
                    { title: 'Normal', value: 'normal' },
                    { title: 'H4', value: 'h4' },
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
            },
            {
              name: 'date',
              title: 'Date',
              type: 'string',
              description: 'Date or time period (e.g., "2024", "Q1 2024", "March 15")',
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Icon name or emoji for this step',
              placeholder: 'calendar, check, star, 🎯',
            },
            {
              name: 'image',
              title: 'Step Image',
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
              name: 'status',
              title: 'Status',
              type: 'string',
              options: {
                list: [
                  { title: 'Completed', value: 'completed' },
                  { title: 'In Progress', value: 'inProgress' },
                  { title: 'Upcoming', value: 'upcoming' },
                  { title: 'Cancelled', value: 'cancelled' },
                ],
              },
              initialValue: 'completed',
            },
            {
              name: 'link',
              title: 'Link',
              type: 'object',
              description: 'Optional link for this step',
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
          ],
          preview: {
            select: {
              title: 'title',
              date: 'date',
              status: 'status',
              icon: 'icon',
              media: 'image',
            },
            prepare(selection) {
              const { title, date, status, icon, media } = selection;
              
              const statusEmojis = {
                completed: '✅',
                inProgress: '🔄',
                upcoming: '⏳',
                cancelled: '❌',
              };
              
              const statusEmoji = statusEmojis[status as keyof typeof statusEmojis] || '';
              const dateText = date ? ` • ${date}` : '';
              
              return {
                title: `${statusEmoji} ${title}`,
                subtitle: `${status}${dateText}`,
                media: media || (() => icon || '📅'),
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(2).max(20),
    }),
    defineField({
      name: 'orientation',
      title: 'Timeline Orientation',
      type: 'string',
      options: {
        list: [
          { title: 'Vertical', value: 'vertical' },
          { title: 'Horizontal', value: 'horizontal' },
        ],
        layout: 'radio',
      },
      initialValue: 'vertical',
    }),
    defineField({
      name: 'style',
      title: 'Timeline Style',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Minimal', value: 'minimal' },
          { title: 'Cards', value: 'cards' },
          { title: 'Alternating', value: 'alternating' },
        ],
      },
      initialValue: 'default',
    }),
    defineField({
      name: 'showConnector',
      title: 'Show Connector Line',
      type: 'boolean',
      description: 'Show connecting line between steps',
      initialValue: true,
    }),
    defineField({
      name: 'showDates',
      title: 'Show Dates',
      type: 'boolean',
      description: 'Display dates for each step',
      initialValue: true,
    }),
    defineField({
      name: 'showIcons',
      title: 'Show Icons',
      type: 'boolean',
      description: 'Display icons for each step',
      initialValue: true,
    }),
    defineField({
      name: 'animated',
      title: 'Animated',
      type: 'boolean',
      description: 'Animate timeline steps on scroll',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      steps: 'steps',
      orientation: 'orientation',
      style: 'style',
    },
    prepare(selection) {
      const { title, steps, orientation, style } = selection;
      const stepCount = steps ? steps.length : 0;
      const displayTitle = title || 'Timeline';
      
      return {
        title: displayTitle,
        subtitle: `${stepCount} steps • ${orientation} • ${style}`,
        media: () => '📅',
      };
    },
  },
});