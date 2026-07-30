import { defineType, defineField } from 'sanity';

export const post = defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  icon: () => '📝',
  fields: [
    defineField({
      name: 'title',
      title: 'Post Title',
      type: 'string',
      description: 'The main title of your blog post. Keep it engaging and under 60 characters for SEO.',
      validation: (Rule) => Rule.required().max(100).warning('Titles over 60 characters may be truncated in search results'),
    }),
    defineField({
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      description: 'The URL-friendly version of your title. Click "Generate" to auto-create from title.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Author',
      type: 'reference',
      description: 'Select the author of this post',
      to: { type: 'author' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'mainImage',
      title: 'Featured Image',
      type: 'image',
      description: 'Main image for your post. Recommended size: 1200x630px for social sharing.',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt Text',
          description: 'Describe the image for accessibility and SEO (required)',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      description: 'Organize your post with relevant categories',
      of: [{ type: 'reference', to: { type: 'category' } }],
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published Date',
      type: 'datetime',
      description: 'When this post was or will be published',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      description: 'A brief summary of your post (150-160 characters). This appears in search results and social shares.',
      rows: 4,
      validation: (Rule) => Rule.max(200).warning('Keep excerpts under 160 characters for optimal SEO'),
    }),
    defineField({
      name: 'content',
      title: 'Post Content',
      type: 'array',
      description: 'The main content of your blog post. Use rich blocks to create engaging layouts.',
      of: [
        { 
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'H1', value: 'h1'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
            {title: 'H4', value: 'h4'},
            {title: 'Quote', value: 'blockquote'},
          ]
        },
        { type: 'columnBlock' },
        { type: 'calloutBlock' },
        { type: 'codeBlock' },
        { type: 'audioBlock' },
        { type: 'chartBlock' },
        { type: 'tabsBlock' },
        { type: 'accordionBlock' },
        { type: 'imageGalleryBlock' },
        { type: 'quoteBlock' },
        { type: 'comparisonBlock' },
        { type: 'timelineBlock' },
        { type: 'image' },
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO Settings',
      type: 'object',
      description: 'Search engine optimization settings for better discoverability',
      fields: [
        {
          name: 'title',
          title: 'SEO Title',
          type: 'string',
          description: 'Custom title for search engines (50-60 characters)',
          validation: (Rule) => Rule.max(60),
        },
        {
          name: 'description',
          title: 'Meta Description',
          type: 'text',
          description: 'Description for search results (150-160 characters)',
          rows: 3,
          validation: (Rule) => Rule.max(160),
        },
        {
          name: 'image',
          title: 'Social Share Image',
          type: 'image',
          description: 'Custom image for social media sharing (1200x630px)',
          options: {
            hotspot: true,
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
      publishedAt: 'publishedAt',
      excerpt: 'excerpt',
    },
    prepare(selection) {
      const { author, publishedAt, excerpt } = selection;
      const publishDate = publishedAt ? new Date(publishedAt).toLocaleDateString() : 'Not published';
      
      let subtitle = '';
      if (author) subtitle += `by ${author}`;
      if (publishDate) subtitle += ` • ${publishDate}`;
      if (excerpt) subtitle += ` • ${excerpt.substring(0, 50)}${excerpt.length > 50 ? '...' : ''}`;
      
      return {
        ...selection,
        subtitle: subtitle || 'Draft post',
      };
    },
  },
  orderings: [
    {
      title: 'Published Date, New',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
    {
      title: 'Published Date, Old',
      name: 'publishedAtAsc',
      by: [{ field: 'publishedAt', direction: 'asc' }],
    },
  ],
});