import { defineType, defineField } from 'sanity';

export const quoteBlock = defineType({
  name: 'quoteBlock',
  title: 'Quote/Testimonial',
  type: 'object',
  icon: () => '💬',
  fieldsets: [
    {
      name: 'content',
      title: 'Quote Content',
      options: { columns: 1 }
    },
    {
      name: 'author',
      title: 'Author Information',
      options: { columns: 2 }
    },
    {
      name: 'styling',
      title: 'Styling & Options',
      options: { columns: 2, collapsible: true, collapsed: false }
    },
    {
      name: 'advanced',
      title: 'Advanced Options',
      options: { columns: 2, collapsible: true, collapsed: true }
    }
  ],
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(500),
      fieldset: 'content'
    }),
    defineField({
      name: 'author',
      title: 'Author Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
      fieldset: 'author'
    }),
    defineField({
      name: 'role',
      title: 'Author Role/Title',
      type: 'string',
      description: 'Job title, position, or description',
      placeholder: 'CEO, Product Manager, Customer',
      fieldset: 'author'
    }),
    defineField({
      name: 'company',
      title: 'Company/Organization',
      type: 'string',
      description: 'Company or organization name',
      fieldset: 'author'
    }),
    defineField({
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
      fieldset: 'author'
    }),
    defineField({
      name: 'style',
      title: 'Quote Style',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'Highlighted', value: 'highlighted' },
          { title: 'Bordered', value: 'bordered' },
          { title: 'Card', value: 'card' },
          { title: 'Minimal', value: 'minimal' },
        ],
        layout: 'radio',
      },
      initialValue: 'default',
      fieldset: 'styling'
    }),
    defineField({
      name: 'size',
      title: 'Quote Size',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
      fieldset: 'styling'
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
      initialValue: 'left',
      fieldset: 'styling'
    }),
    defineField({
      name: 'showQuoteMarks',
      title: 'Show Quote Marks',
      type: 'boolean',
      description: 'Display quotation marks',
      initialValue: true,
      fieldset: 'styling'
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      description: 'Optional star rating (1-5)',
      validation: (Rule) => Rule.min(1).max(5),
      fieldset: 'advanced'
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'object',
      description: 'Optional link (e.g., to full testimonial, social profile)',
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
          placeholder: 'Read full story',
        },
      ],
      fieldset: 'advanced'
    }),
    defineField({
      name: 'featured',
      title: 'Featured Quote',
      type: 'boolean',
      description: 'Mark as featured/highlighted quote',
      initialValue: false,
      fieldset: 'advanced'
    }),
  ],
  preview: {
    select: {
      quote: 'quote',
      author: 'author',
      role: 'role',
      company: 'company',
      avatar: 'avatar',
      featured: 'featured',
    },
    prepare(selection) {
      const { quote, author, role, company, avatar, featured } = selection;
      const quotePreview = quote ? quote.substring(0, 60) + (quote.length > 60 ? '...' : '') : 'No quote';
      
      let subtitle = author || 'Unknown Author';
      if (role) subtitle += `, ${role}`;
      if (company) subtitle += ` at ${company}`;
      
      return {
        title: `${featured ? '⭐ ' : ''}"${quotePreview}"`,
        subtitle,
        media: avatar || (() => '💬'),
      };
    },
  },
});