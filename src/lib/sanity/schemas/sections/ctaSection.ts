import { defineType, defineField } from 'sanity';

export const ctaSection = defineType({
  name: 'ctaSection',
  title: 'CTA Section',
  type: 'object',
  icon: () => '🎯',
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
        {
          name: 'size',
          title: 'Button Size',
          type: 'string',
          options: {
            list: [
              { title: 'Small', value: 'sm' },
              { title: 'Default', value: 'default' },
              { title: 'Large', value: 'lg' },
            ],
          },
          initialValue: 'lg',
        },
      ],
      validation: (Rule) => Rule.required(),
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
        {
          name: 'size',
          title: 'Button Size',
          type: 'string',
          options: {
            list: [
              { title: 'Small', value: 'sm' },
              { title: 'Default', value: 'default' },
              { title: 'Large', value: 'lg' },
            ],
          },
          initialValue: 'lg',
        },
      ],
    }),
    defineField({
      name: 'layout',
      title: 'Layout Style',
      type: 'string',
      options: {
        list: [
          { title: 'Center Aligned', value: 'center' },
          { title: 'Left Aligned', value: 'left' },
          { title: 'Split (Text Left, Image Right)', value: 'split' },
          { title: 'Banner Style', value: 'banner' },
        ],
      },
      initialValue: 'center',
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
    }),
    defineField({
      name: 'sideImage',
      title: 'Side Image',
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
      hidden: ({ parent }) => parent?.layout !== 'split',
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
              { title: 'Gradient', value: 'gradient' },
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
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Primary', value: 'primary' },
          { title: 'Secondary', value: 'secondary' },
          { title: 'Dark', value: 'dark' },
          { title: 'Light', value: 'light' },
          { title: 'Gradient', value: 'gradient' },
        ],
      },
      initialValue: 'primary',
    }),
    defineField({
      name: 'urgency',
      title: 'Urgency Elements',
      type: 'object',
      description: 'Add urgency or scarcity elements',
      fields: [
        {
          name: 'show',
          title: 'Show Urgency',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'type',
          title: 'Urgency Type',
          type: 'string',
          options: {
            list: [
              { title: 'Limited Time', value: 'time' },
              { title: 'Limited Quantity', value: 'quantity' },
              { title: 'Social Proof', value: 'social' },
            ],
          },
          initialValue: 'time',
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'text',
          title: 'Urgency Text',
          type: 'string',
          placeholder: 'Limited time offer - 50% off!',
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'countdown',
          title: 'Countdown Timer',
          type: 'object',
          fields: [
            {
              name: 'enabled',
              title: 'Enable Countdown',
              type: 'boolean',
              initialValue: false,
            },
            {
              name: 'endDate',
              title: 'End Date',
              type: 'datetime',
              hidden: ({ parent }) => !parent?.enabled,
            },
          ],
          hidden: ({ parent }) => !parent?.show || parent?.type !== 'time',
        },
      ],
    }),
    defineField({
      name: 'trustSignals',
      title: 'Trust Signals',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'text',
              title: 'Trust Signal Text',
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
      description: 'Add trust elements like "No credit card required", "Free trial"',
    }),
  ],
  preview: {
    select: {
      headline: 'headline',
      subheadline: 'subheadline',
      layout: 'layout',
      backgroundColor: 'backgroundColor',
      media: 'backgroundImage',
    },
    prepare(selection) {
      const { headline, subheadline, layout, backgroundColor, media } = selection;
      
      return {
        title: headline || 'CTA Section',
        subtitle: `${layout} • ${backgroundColor} • ${subheadline || 'No subheadline'}`,
        media: media || (() => '🎯'),
      };
    },
  },
});