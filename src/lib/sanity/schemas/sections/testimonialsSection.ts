import { defineType, defineField } from 'sanity';

export const testimonialsSection = defineType({
  name: 'testimonialsSection',
  title: 'Testimonials Section',
  type: 'object',
  icon: () => '💬',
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
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Testimonial',
          fields: [
            {
              name: 'quote',
              title: 'Quote',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required().max(500),
            },
            {
              name: 'author',
              title: 'Author Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'role',
              title: 'Author Role/Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'company',
              title: 'Company/Organization',
              type: 'string',
            },
            {
              name: 'avatar',
              title: 'Author Avatar',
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
              name: 'companyLogo',
              title: 'Company Logo',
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
              name: 'rating',
              title: 'Rating',
              type: 'number',
              description: 'Star rating (1-5)',
              validation: (Rule) => Rule.min(1).max(5),
              initialValue: 5,
            },
            {
              name: 'featured',
              title: 'Featured Testimonial',
              type: 'boolean',
              description: 'Mark as featured/highlighted',
              initialValue: false,
            },
            {
              name: 'source',
              title: 'Source Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Website', value: 'website' },
                  { title: 'Google Reviews', value: 'google' },
                  { title: 'Trustpilot', value: 'trustpilot' },
                  { title: 'ProductHunt', value: 'producthunt' },
                  { title: 'Twitter', value: 'twitter' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Email', value: 'email' },
                  { title: 'Survey', value: 'survey' },
                ],
              },
              initialValue: 'website',
            },
            {
              name: 'sourceUrl',
              title: 'Source URL',
              type: 'url',
              description: 'Link to original testimonial (optional)',
            },
            {
              name: 'date',
              title: 'Testimonial Date',
              type: 'date',
              description: 'When the testimonial was given',
            },
            {
              name: 'verified',
              title: 'Verified Testimonial',
              type: 'boolean',
              description: 'Mark as verified/authentic',
              initialValue: true,
            },
          ],
          preview: {
            select: {
              quote: 'quote',
              author: 'author',
              role: 'role',
              company: 'company',
              rating: 'rating',
              featured: 'featured',
              avatar: 'avatar',
            },
            prepare(selection) {
              const { quote, author, role, company, rating, featured, avatar } = selection;
              const quotePreview = quote ? quote.substring(0, 60) + '...' : 'No quote';
              const stars = '⭐'.repeat(rating || 5);
              const companyText = company ? ` at ${company}` : '';
              const featuredPrefix = featured ? '⭐ ' : '';
              
              return {
                title: `${featuredPrefix}"${quotePreview}"`,
                subtitle: `${stars} ${author}, ${role}${companyText}`,
                media: avatar || (() => '💬'),
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(20),
    }),
    defineField({
      name: 'layout',
      title: 'Layout Style',
      type: 'string',
      options: {
        list: [
          { title: 'Grid (2 columns)', value: 'grid-2' },
          { title: 'Grid (3 columns)', value: 'grid-3' },
          { title: 'Carousel', value: 'carousel' },
          { title: 'Masonry', value: 'masonry' },
          { title: 'Single Featured', value: 'featured' },
        ],
      },
      initialValue: 'grid-3',
    }),
    defineField({
      name: 'showRatings',
      title: 'Show Star Ratings',
      type: 'boolean',
      description: 'Display star ratings for testimonials',
      initialValue: true,
    }),
    defineField({
      name: 'showCompanyLogos',
      title: 'Show Company Logos',
      type: 'boolean',
      description: 'Display company logos when available',
      initialValue: true,
    }),
    defineField({
      name: 'showSource',
      title: 'Show Source Platform',
      type: 'boolean',
      description: 'Display where the testimonial came from',
      initialValue: false,
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay Carousel',
      type: 'boolean',
      description: 'Auto-advance carousel testimonials',
      initialValue: true,
      hidden: ({ parent }) => parent?.layout !== 'carousel',
    }),
    defineField({
      name: 'autoplaySpeed',
      title: 'Autoplay Speed (seconds)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(2).max(15),
      hidden: ({ parent }) => parent?.layout !== 'carousel' || !parent?.autoplay,
    }),
    defineField({
      name: 'overallRating',
      title: 'Overall Rating Display',
      type: 'object',
      description: 'Show aggregate rating statistics',
      fields: [
        {
          name: 'show',
          title: 'Show Overall Rating',
          type: 'boolean',
          initialValue: false,
        },
        {
          name: 'rating',
          title: 'Average Rating',
          type: 'number',
          validation: (Rule) => Rule.min(1).max(5),
          initialValue: 4.8,
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'totalReviews',
          title: 'Total Number of Reviews',
          type: 'number',
          validation: (Rule) => Rule.min(1),
          initialValue: 100,
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'platform',
          title: 'Review Platform',
          type: 'string',
          placeholder: 'Google Reviews, Trustpilot, etc.',
          hidden: ({ parent }) => !parent?.show,
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      testimonials: 'testimonials',
      layout: 'layout',
    },
    prepare(selection) {
      const { title, testimonials, layout } = selection;
      const testimonialCount = testimonials ? testimonials.length : 0;
      const displayTitle = title || 'Testimonials Section';
      
      return {
        title: displayTitle,
        subtitle: `${testimonialCount} testimonials • ${layout}`,
        media: () => '💬',
      };
    },
  },
});