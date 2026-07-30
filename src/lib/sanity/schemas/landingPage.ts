import { defineType, defineField } from 'sanity';

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'seoTitle',
      title: 'SEO Title',
      type: 'string',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.max(160),
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      of: [
        { type: 'heroSection' },
        { type: 'featuresSection' },
        { type: 'pricingSection' },
        { type: 'testimonialsSection' },
        { type: 'statsSection' },
        { type: 'faqSection' },
        { type: 'ctaSection' },
      ],
      options: {
        insertMenu: {
          groups: [
            {
              name: 'headers',
              title: 'Headers & CTAs',
              of: ['heroSection', 'ctaSection'],
            },
            {
              name: 'content',
              title: 'Content Sections',
              of: ['featuresSection', 'testimonialsSection', 'statsSection'],
            },
            {
              name: 'conversion',
              title: 'Conversion',
              of: ['pricingSection', 'faqSection'],
            },
          ],
        },
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
    },
    prepare(selection) {
      const { title, slug } = selection;
      return {
        title,
        subtitle: `/${slug}`,
      };
    },
  },
});