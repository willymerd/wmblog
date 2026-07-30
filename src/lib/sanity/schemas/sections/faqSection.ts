import { defineType, defineField } from 'sanity';

export const faqSection = defineType({
  name: 'faqSection',
  title: 'FAQ Section',
  type: 'object',
  icon: () => '❓',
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
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'FAQ Item',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required().max(200),
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'array',
              of: [
                {
                  type: 'block',
                  styles: [
                    { title: 'Normal', value: 'normal' },
                  ],
                  lists: [
                    { title: 'Bullet', value: 'bullet' },
                    { title: 'Numbered', value: 'number' },
                  ],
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
              validation: (Rule) => Rule.required().min(1),
            },
            {
              name: 'category',
              title: 'FAQ Category',
              type: 'string',
              options: {
                list: [
                  { title: 'General', value: 'general' },
                  { title: 'Pricing', value: 'pricing' },
                  { title: 'Technical', value: 'technical' },
                  { title: 'Account', value: 'account' },
                  { title: 'Billing', value: 'billing' },
                  { title: 'Support', value: 'support' },
                ],
              },
              initialValue: 'general',
            },
            {
              name: 'priority',
              title: 'Priority',
              type: 'number',
              description: 'Higher numbers appear first',
              initialValue: 1,
              validation: (Rule) => Rule.min(1).max(10),
            },
            {
              name: 'featured',
              title: 'Featured FAQ',
              type: 'boolean',
              description: 'Mark as important/featured',
              initialValue: false,
            },
          ],
          preview: {
            select: {
              question: 'question',
              answer: 'answer',
              category: 'category',
              featured: 'featured',
              priority: 'priority',
            },
            prepare(selection) {
              const { question, answer, category, featured, priority } = selection;
              const answerText = answer && answer[0] && answer[0].children 
                ? answer[0].children[0]?.text || 'No answer'
                : 'No answer';
              
              const featuredPrefix = featured ? '⭐ ' : '';
              const priorityText = priority > 1 ? ` (P${priority})` : '';
              
              return {
                title: `${featuredPrefix}${question}`,
                subtitle: `${category}${priorityText} • ${answerText.substring(0, 60)}...`,
                media: () => '❓',
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(30),
    }),
    defineField({
      name: 'layout',
      title: 'Layout Style',
      type: 'string',
      options: {
        list: [
          { title: 'Single Column', value: 'single' },
          { title: 'Two Columns', value: 'two-column' },
          { title: 'Accordion', value: 'accordion' },
          { title: 'Tabbed by Category', value: 'tabbed' },
        ],
      },
      initialValue: 'accordion',
    }),
    defineField({
      name: 'allowMultipleOpen',
      title: 'Allow Multiple Open',
      type: 'boolean',
      description: 'Allow multiple FAQ items to be open simultaneously',
      initialValue: false,
      hidden: ({ parent }) => parent?.layout !== 'accordion',
    }),
    defineField({
      name: 'showCategories',
      title: 'Show Category Filters',
      type: 'boolean',
      description: 'Display category filter buttons',
      initialValue: false,
    }),
    defineField({
      name: 'searchable',
      title: 'Enable Search',
      type: 'boolean',
      description: 'Add search functionality to filter FAQs',
      initialValue: false,
    }),
    defineField({
      name: 'contactCta',
      title: 'Contact CTA',
      type: 'object',
      description: 'Call-to-action for questions not answered in FAQ',
      fields: [
        {
          name: 'show',
          title: 'Show Contact CTA',
          type: 'boolean',
          initialValue: true,
        },
        {
          name: 'title',
          title: 'CTA Title',
          type: 'string',
          initialValue: "Still have questions?",
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'description',
          title: 'CTA Description',
          type: 'string',
          initialValue: "Can't find the answer you're looking for? Please chat to our friendly team.",
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Get in touch',
          hidden: ({ parent }) => !parent?.show,
        },
        {
          name: 'buttonUrl',
          title: 'Button URL',
          type: 'url',
          hidden: ({ parent }) => !parent?.show,
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      faqs: 'faqs',
      layout: 'layout',
    },
    prepare(selection) {
      const { title, faqs, layout } = selection;
      const faqCount = faqs ? faqs.length : 0;
      const displayTitle = title || 'FAQ Section';
      
      return {
        title: displayTitle,
        subtitle: `${faqCount} FAQs • ${layout}`,
        media: () => '❓',
      };
    },
  },
});