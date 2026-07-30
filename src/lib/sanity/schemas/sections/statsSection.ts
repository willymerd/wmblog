import { defineType, defineField } from 'sanity';

export const statsSection = defineType({
  name: 'statsSection',
  title: 'Stats Section',
  type: 'object',
  icon: () => '📊',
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
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Statistic',
          fields: [
            {
              name: 'number',
              title: 'Number',
              type: 'string',
              description: 'The main statistic (e.g., "10K", "99%", "$2M")',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Description of the statistic',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Additional Description',
              type: 'text',
              rows: 2,
              description: 'Optional additional context',
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
              description: 'Icon name or emoji',
              placeholder: 'users, chart, dollar, 📈',
            },
            {
              name: 'prefix',
              title: 'Number Prefix',
              type: 'string',
              description: 'Prefix for the number (e.g., "$", "+")',
              placeholder: '$, +, ~',
            },
            {
              name: 'suffix',
              title: 'Number Suffix',
              type: 'string',
              description: 'Suffix for the number (e.g., "%", "K", "M")',
              placeholder: '%, K, M, +',
            },
            {
              name: 'animationType',
              title: 'Animation Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Count Up', value: 'countUp' },
                  { title: 'Fade In', value: 'fadeIn' },
                  { title: 'Slide Up', value: 'slideUp' },
                  { title: 'None', value: 'none' },
                ],
              },
              initialValue: 'countUp',
            },
            {
              name: 'animationDuration',
              title: 'Animation Duration (seconds)',
              type: 'number',
              initialValue: 2,
              validation: (Rule) => Rule.min(0.5).max(10),
              hidden: ({ parent }) => parent?.animationType === 'none',
            },
            {
              name: 'color',
              title: 'Accent Color',
              type: 'string',
              options: {
                list: [
                  { title: 'Default', value: 'default' },
                  { title: 'Primary', value: 'primary' },
                  { title: 'Success', value: 'success' },
                  { title: 'Warning', value: 'warning' },
                  { title: 'Error', value: 'error' },
                ],
              },
              initialValue: 'primary',
            },
            {
              name: 'highlighted',
              title: 'Highlighted Stat',
              type: 'boolean',
              description: 'Make this statistic stand out',
              initialValue: false,
            },
          ],
          preview: {
            select: {
              number: 'number',
              label: 'label',
              prefix: 'prefix',
              suffix: 'suffix',
              icon: 'icon',
              highlighted: 'highlighted',
            },
            prepare(selection) {
              const { number, label, prefix, suffix, icon, highlighted } = selection;
              const displayNumber = `${prefix || ''}${number}${suffix || ''}`;
              const highlightPrefix = highlighted ? '⭐ ' : '';
              
              return {
                title: `${highlightPrefix}${displayNumber}`,
                subtitle: label,
                media: () => icon || '📊',
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(8),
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
          { title: 'Single Row', value: 'row' },
          { title: 'Alternating', value: 'alternating' },
        ],
      },
      initialValue: 'grid-4',
    }),
    defineField({
      name: 'style',
      title: 'Visual Style',
      type: 'string',
      options: {
        list: [
          { title: 'Minimal', value: 'minimal' },
          { title: 'Cards', value: 'cards' },
          { title: 'Bordered', value: 'bordered' },
          { title: 'Background', value: 'background' },
        ],
      },
      initialValue: 'minimal',
    }),
    defineField({
      name: 'alignment',
      title: 'Text Alignment',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Center', value: 'center' },
          { title: 'Right', value: 'right' },
        ],
      },
      initialValue: 'center',
    }),
    defineField({
      name: 'showIcons',
      title: 'Show Icons',
      type: 'boolean',
      description: 'Display icons for each statistic',
      initialValue: true,
    }),
    defineField({
      name: 'animateOnScroll',
      title: 'Animate on Scroll',
      type: 'boolean',
      description: 'Trigger animations when section comes into view',
      initialValue: true,
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Transparent', value: 'transparent' },
          { title: 'Light', value: 'light' },
          { title: 'Dark', value: 'dark' },
          { title: 'Primary', value: 'primary' },
          { title: 'Gradient', value: 'gradient' },
        ],
      },
      initialValue: 'transparent',
    }),
    defineField({
      name: 'spacing',
      title: 'Section Spacing',
      type: 'string',
      options: {
        list: [
          { title: 'Compact', value: 'compact' },
          { title: 'Normal', value: 'normal' },
          { title: 'Spacious', value: 'spacious' },
        ],
      },
      initialValue: 'normal',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      stats: 'stats',
      layout: 'layout',
      style: 'style',
    },
    prepare(selection) {
      const { title, stats, layout, style } = selection;
      const statCount = stats ? stats.length : 0;
      const displayTitle = title || 'Stats Section';
      
      return {
        title: displayTitle,
        subtitle: `${statCount} stats • ${layout} • ${style}`,
        media: () => '📊',
      };
    },
  },
});