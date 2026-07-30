import { defineType, defineField } from 'sanity';

export const pricingSection = defineType({
  name: 'pricingSection',
  title: 'Pricing Section',
  type: 'object',
  icon: () => '💰',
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
      name: 'billingToggle',
      title: 'Enable Billing Toggle',
      type: 'boolean',
      description: 'Show monthly/yearly billing toggle',
      initialValue: true,
    }),
    defineField({
      name: 'yearlyDiscount',
      title: 'Yearly Discount (%)',
      type: 'number',
      description: 'Percentage discount for yearly billing',
      initialValue: 20,
      validation: (Rule) => Rule.min(0).max(100),
      hidden: ({ parent }) => !parent?.billingToggle,
    }),
    defineField({
      name: 'plans',
      title: 'Pricing Plans',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Pricing Plan',
          fields: [
            {
              name: 'name',
              title: 'Plan Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'description',
              title: 'Plan Description',
              type: 'text',
              rows: 2,
            },
            {
              name: 'monthlyPrice',
              title: 'Monthly Price',
              type: 'number',
              validation: (Rule) => Rule.required().min(0),
            },
            {
              name: 'yearlyPrice',
              title: 'Yearly Price',
              type: 'number',
              description: 'Leave empty to auto-calculate with discount',
              validation: (Rule) => Rule.min(0),
            },
            {
              name: 'currency',
              title: 'Currency',
              type: 'string',
              options: {
                list: [
                  { title: 'USD ($)', value: 'USD' },
                  { title: 'EUR (€)', value: 'EUR' },
                  { title: 'GBP (£)', value: 'GBP' },
                  { title: 'IDR (Rp)', value: 'IDR' },
                ],
              },
              initialValue: 'USD',
            },
            {
              name: 'period',
              title: 'Billing Period',
              type: 'string',
              options: {
                list: [
                  { title: 'Per Month', value: 'month' },
                  { title: 'Per Year', value: 'year' },
                  { title: 'One Time', value: 'once' },
                  { title: 'Per User', value: 'user' },
                ],
              },
              initialValue: 'month',
            },
            {
              name: 'features',
              title: 'Plan Features',
              type: 'array',
              of: [
                {
                  type: 'object',
                  fields: [
                    {
                      name: 'text',
                      title: 'Feature Text',
                      type: 'string',
                      validation: (Rule) => Rule.required(),
                    },
                    {
                      name: 'included',
                      title: 'Included',
                      type: 'boolean',
                      initialValue: true,
                    },
                    {
                      name: 'highlight',
                      title: 'Highlight Feature',
                      type: 'boolean',
                      initialValue: false,
                    },
                  ],
                  preview: {
                    select: {
                      text: 'text',
                      included: 'included',
                      highlight: 'highlight',
                    },
                    prepare(selection) {
                      const { text, included, highlight } = selection;
                      const prefix = included ? '✅' : '❌';
                      const highlightPrefix = highlight ? '⭐ ' : '';
                      
                      return {
                        title: `${prefix} ${highlightPrefix}${text}`,
                      };
                    },
                  },
                },
              ],
              validation: (Rule) => Rule.required().min(1),
            },
            {
              name: 'highlighted',
              title: 'Popular/Recommended Plan',
              type: 'boolean',
              description: 'Mark as most popular or recommended',
              initialValue: false,
            },
            {
              name: 'badge',
              title: 'Plan Badge',
              type: 'string',
              description: 'Optional badge text (e.g., "Most Popular", "Best Value")',
              placeholder: 'Most Popular',
            },
            {
              name: 'ctaText',
              title: 'CTA Button Text',
              type: 'string',
              initialValue: 'Get Started',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'ctaUrl',
              title: 'CTA Button URL',
              type: 'url',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'ctaStyle',
              title: 'CTA Button Style',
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
              name: 'trialDays',
              title: 'Free Trial Days',
              type: 'number',
              description: 'Number of free trial days (optional)',
              validation: (Rule) => Rule.min(0).max(365),
            },
          ],
          preview: {
            select: {
              name: 'name',
              monthlyPrice: 'monthlyPrice',
              currency: 'currency',
              highlighted: 'highlighted',
              badge: 'badge',
            },
            prepare(selection) {
              const { name, monthlyPrice, currency, highlighted, badge } = selection;
              const currencySymbols = {
                USD: '$',
                EUR: '€',
                GBP: '£',
                IDR: 'Rp',
              };
              
              const symbol = currencySymbols[currency as keyof typeof currencySymbols] || currency;
              const price = monthlyPrice === 0 ? 'Free' : `${symbol}${monthlyPrice}`;
              const highlightPrefix = highlighted ? '⭐ ' : '';
              const badgeText = badge ? ` • ${badge}` : '';
              
              return {
                title: `${highlightPrefix}${name}`,
                subtitle: `${price}/month${badgeText}`,
                media: () => '💰',
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(6),
    }),
    defineField({
      name: 'faq',
      title: 'Pricing FAQ',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'question',
              title: 'Question',
              type: 'string',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'disclaimer',
      title: 'Pricing Disclaimer',
      type: 'text',
      rows: 2,
      description: 'Optional disclaimer text (e.g., "Prices exclude taxes")',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      plans: 'plans',
      billingToggle: 'billingToggle',
    },
    prepare(selection) {
      const { title, plans, billingToggle } = selection;
      const planCount = plans ? plans.length : 0;
      const displayTitle = title || 'Pricing Section';
      const billingText = billingToggle ? 'Monthly/Yearly' : 'Fixed billing';
      
      return {
        title: displayTitle,
        subtitle: `${planCount} plans • ${billingText}`,
        media: () => '💰',
      };
    },
  },
});