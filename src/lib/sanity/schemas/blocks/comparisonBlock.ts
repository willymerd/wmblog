import { defineType, defineField } from 'sanity';

export const comparisonBlock = defineType({
  name: 'comparisonBlock',
  title: 'Before/After Comparison',
  type: 'object',
  icon: () => '⚖️',
  fields: [
    defineField({
      name: 'title',
      title: 'Comparison Title',
      type: 'string',
      description: 'Optional title for the comparison',
    }),
    defineField({
      name: 'beforeImage',
      title: 'Before Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'afterImage',
      title: 'After Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          validation: (Rule) => Rule.required(),
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'beforeLabel',
      title: 'Before Label',
      type: 'string',
      initialValue: 'Before',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'afterLabel',
      title: 'After Label',
      type: 'string',
      initialValue: 'After',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'beforeText',
      title: 'Before Description',
      type: 'text',
      rows: 3,
      description: 'Optional description for the before state',
    }),
    defineField({
      name: 'afterText',
      title: 'After Description',
      type: 'text',
      rows: 3,
      description: 'Optional description for the after state',
    }),
    defineField({
      name: 'comparisonType',
      title: 'Comparison Type',
      type: 'string',
      options: {
        list: [
          { title: 'Slider', value: 'slider' },
          { title: 'Side by Side', value: 'sideBySide' },
          { title: 'Hover Reveal', value: 'hover' },
          { title: 'Click Toggle', value: 'toggle' },
        ],
        layout: 'radio',
      },
      initialValue: 'slider',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sliderPosition',
      title: 'Initial Slider Position',
      type: 'number',
      description: 'Initial position of slider (0-100%)',
      initialValue: 50,
      validation: (Rule) => Rule.min(0).max(100),
      hidden: ({ parent }) => parent?.comparisonType !== 'slider',
    }),
    defineField({
      name: 'aspectRatio',
      title: 'Aspect Ratio',
      type: 'string',
      options: {
        list: [
          { title: 'Original', value: 'original' },
          { title: 'Square (1:1)', value: 'square' },
          { title: 'Landscape (16:9)', value: 'landscape' },
          { title: 'Portrait (3:4)', value: 'portrait' },
        ],
      },
      initialValue: 'original',
    }),
    defineField({
      name: 'showLabels',
      title: 'Show Labels',
      type: 'boolean',
      description: 'Display before/after labels on images',
      initialValue: true,
    }),
    defineField({
      name: 'labelPosition',
      title: 'Label Position',
      type: 'string',
      options: {
        list: [
          { title: 'Top Left', value: 'topLeft' },
          { title: 'Top Right', value: 'topRight' },
          { title: 'Bottom Left', value: 'bottomLeft' },
          { title: 'Bottom Right', value: 'bottomRight' },
          { title: 'Center', value: 'center' },
        ],
      },
      initialValue: 'topLeft',
      hidden: ({ parent }) => !parent?.showLabels,
    }),
    defineField({
      name: 'enableZoom',
      title: 'Enable Zoom',
      type: 'boolean',
      description: 'Allow zooming into the images',
      initialValue: false,
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
      description: 'Optional caption for the entire comparison',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      beforeImage: 'beforeImage',
      afterImage: 'afterImage',
      comparisonType: 'comparisonType',
      beforeLabel: 'beforeLabel',
      afterLabel: 'afterLabel',
    },
    prepare(selection) {
      const { title, beforeImage, afterImage, comparisonType, beforeLabel, afterLabel } = selection;
      const displayTitle = title || 'Before/After Comparison';
      const typeText = comparisonType.charAt(0).toUpperCase() + comparisonType.slice(1);
      
      return {
        title: displayTitle,
        subtitle: `${beforeLabel} vs ${afterLabel} • ${typeText}`,
        media: beforeImage || (() => '⚖️'),
      };
    },
  },
});