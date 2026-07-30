import { defineType, defineField } from 'sanity';

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'object',
  icon: () => '🚀',
  fields: [
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'subheadline',
      title: 'Subheadline',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
          ],
          lists: [],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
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
    }),
    defineField({
      name: 'image',
      title: 'Hero Image',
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
    }),
    defineField({
      name: 'primaryCta',
      title: 'Primary CTA',
      type: 'object',
      fields: [
        {
          name: 'text',
          title: 'Button Text',
          type: 'string',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'url',
          title: 'URL',
          type: 'url',
          validation: (Rule) => Rule.required(),
        },
        {
          name: 'style',
          title: 'Button Style',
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
    defineField({
      name: 'secondaryCta',
      title: 'Secondary CTA',
      type: 'object',
      fields: [
        {
          name: 'text',
          title: 'Button Text',
          type: 'string',
        },
        {
          name: 'url',
          title: 'URL',
          type: 'url',
        },
        {
          name: 'style',
          title: 'Button Style',
          type: 'string',
          options: {
            list: [
              { title: 'Primary', value: 'primary' },
              { title: 'Secondary', value: 'secondary' },
              { title: 'Outline', value: 'outline' },
              { title: 'Ghost', value: 'ghost' },
              { title: 'Link', value: 'link' },
            ],
          },
          initialValue: 'outline',
        },
      ],
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Left Text, Right Image', value: 'leftText' },
          { title: 'Right Text, Left Image', value: 'rightText' },
          { title: 'Center Text, Background Image', value: 'centerText' },
          { title: 'Full Width Background', value: 'fullWidth' },
        ],
      },
      initialValue: 'leftText',
    }),
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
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
      hidden: ({ parent }) => parent?.layout !== 'centerText' && parent?.layout !== 'fullWidth',
    }),
    defineField({
      name: 'overlay',
      title: 'Background Overlay',
      type: 'object',
      fields: [
        {
          name: 'enabled',
          title: 'Enable Overlay',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'color',
          title: 'Overlay Color',
          type: 'string',
          options: {
            list: [
              { title: 'Dark', value: 'dark' },
              { title: 'Light', value: 'light' },
              { title: 'Primary', value: 'primary' },
            ],
          },
          initialValue: 'dark',
          hidden: ({ parent }) => !parent?.enabled,
        },
        {
          name: 'opacity',
          title: 'Overlay Opacity',
          type: 'number',
          validation: (Rule) => Rule.min(0).max(100),
          initialValue: 50,
          hidden: ({ parent }) => !parent?.enabled,
        },
      ],
      hidden: ({ parent }) => parent?.layout !== 'centerText' && parent?.layout !== 'fullWidth',
    }),
    defineField({
      name: 'badges',
      title: 'Trust Badges',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Badge Text',
              type: 'string',
            },
            {
              name: 'icon',
              title: 'Icon',
              type: 'string',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'videoUrl',
      title: 'Demo Video URL',
      type: 'url',
      description: 'Optional demo video (YouTube, Vimeo, etc.)',
    }),
  ],
  preview: {
    select: {
      headline: 'headline',
      subheadline: 'subheadline',
      layout: 'layout',
      media: 'image',
    },
    prepare(selection) {
      const { headline, subheadline, layout, media } = selection;
      
      return {
        title: headline || 'Hero Section',
        subtitle: `${layout} • ${subheadline || 'No subheadline'}`,
        media: media || (() => '🚀'),
      };
    },
  },
});