import { defineType, defineField } from 'sanity';

export const imageGalleryBlock = defineType({
  name: 'imageGalleryBlock',
  title: 'Image Gallery',
  type: 'object',
  icon: () => '🖼️',
  fields: [
    defineField({
      name: 'title',
      title: 'Gallery Title',
      type: 'string',
      description: 'Optional title for the gallery',
    }),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [
        {
          type: 'object',
          title: 'Gallery Image',
          fields: [
            {
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description: 'Alternative text for accessibility',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'Optional caption for the image',
            },
            {
              name: 'title',
              title: 'Image Title',
              type: 'string',
              description: 'Optional title for the image',
            },
            {
              name: 'featured',
              title: 'Featured Image',
              type: 'boolean',
              description: 'Mark as featured/hero image',
              initialValue: false,
            },
          ],
          preview: {
            select: {
              title: 'title',
              caption: 'caption',
              alt: 'alt',
              media: 'image',
              featured: 'featured',
            },
            prepare(selection) {
              const { title, caption, alt, media, featured } = selection;
              const displayTitle = title || caption || alt || 'Untitled Image';
              
              return {
                title: `${featured ? '⭐ ' : ''}${displayTitle}`,
                subtitle: caption || alt || 'No caption',
                media,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1).max(50),
    }),
    defineField({
      name: 'layout',
      title: 'Gallery Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Grid', value: 'grid' },
          { title: 'Masonry', value: 'masonry' },
          { title: 'Carousel', value: 'carousel' },
          { title: 'Slideshow', value: 'slideshow' },
        ],
        layout: 'radio',
      },
      initialValue: 'grid',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'columns',
      title: 'Columns',
      type: 'number',
      description: 'Number of columns for grid/masonry layout',
      options: {
        list: [
          { title: '2 Columns', value: 2 },
          { title: '3 Columns', value: 3 },
          { title: '4 Columns', value: 4 },
          { title: '5 Columns', value: 5 },
        ],
      },
      initialValue: 3,
      hidden: ({ parent }) => parent?.layout === 'carousel' || parent?.layout === 'slideshow',
    }),
    defineField({
      name: 'aspectRatio',
      title: 'Image Aspect Ratio',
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
      name: 'gap',
      title: 'Image Gap',
      type: 'string',
      options: {
        list: [
          { title: 'None', value: 'none' },
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'lightbox',
      title: 'Enable Lightbox',
      type: 'boolean',
      description: 'Allow clicking images to view in full size',
      initialValue: true,
    }),
    defineField({
      name: 'showCaptions',
      title: 'Show Captions',
      type: 'boolean',
      description: 'Display image captions',
      initialValue: true,
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay',
      type: 'boolean',
      description: 'Auto-advance carousel/slideshow',
      initialValue: false,
      hidden: ({ parent }) => parent?.layout !== 'carousel' && parent?.layout !== 'slideshow',
    }),
    defineField({
      name: 'autoplaySpeed',
      title: 'Autoplay Speed (seconds)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(30),
      hidden: ({ parent }) => !parent?.autoplay || (parent?.layout !== 'carousel' && parent?.layout !== 'slideshow'),
    }),
    defineField({
      name: 'showThumbnails',
      title: 'Show Thumbnails',
      type: 'boolean',
      description: 'Show thumbnail navigation',
      initialValue: false,
      hidden: ({ parent }) => parent?.layout !== 'carousel' && parent?.layout !== 'slideshow',
    }),
    defineField({
      name: 'lazy',
      title: 'Lazy Loading',
      type: 'boolean',
      description: 'Load images as they come into view',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      images: 'images',
      layout: 'layout',
      columns: 'columns',
    },
    prepare(selection) {
      const { title, images, layout, columns } = selection;
      const imageCount = images ? images.length : 0;
      const displayTitle = title || 'Image Gallery';
      
      let layoutText = layout;
      if (layout === 'grid' || layout === 'masonry') {
        layoutText += ` (${columns} cols)`;
      }
      
      return {
        title: displayTitle,
        subtitle: `${imageCount} images • ${layoutText}`,
        media: () => '🖼️',
      };
    },
  },
});