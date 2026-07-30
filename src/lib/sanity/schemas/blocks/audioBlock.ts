import { defineType, defineField } from 'sanity';

export const audioBlock = defineType({
  name: 'audioBlock',
  title: 'Audio/Media Block',
  type: 'object',
  icon: () => '🎵',
  fields: [
    defineField({
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Audio File', value: 'audio' },
          { title: 'Spotify', value: 'spotify' },
          { title: 'YouTube', value: 'youtube' },
          { title: 'SoundCloud', value: 'soundcloud' },
        ],
        layout: 'radio',
      },
      initialValue: 'audio',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'Title of the audio/media',
    }),
    defineField({
      name: 'artist',
      title: 'Artist/Creator',
      type: 'string',
      description: 'Artist, creator, or channel name',
    }),
    defineField({
      name: 'audioFile',
      title: 'Audio File',
      type: 'file',
      options: {
        accept: 'audio/*',
      },
      hidden: ({ parent }) => parent?.mediaType !== 'audio',
      validation: (Rule) => 
        Rule.custom((audioFile, context) => {
          const mediaType = (context.parent as any)?.mediaType;
          if (mediaType === 'audio' && !audioFile) {
            return 'Audio file is required when media type is "Audio File"';
          }
          return true;
        }),
    }),
    defineField({
      name: 'embedUrl',
      title: 'Embed URL',
      type: 'url',
      description: 'Spotify track URL, YouTube video URL, or SoundCloud track URL',
      placeholder: 'https://open.spotify.com/track/...',
      hidden: ({ parent }) => parent?.mediaType === 'audio',
      validation: (Rule) => 
        Rule.custom((embedUrl, context) => {
          const mediaType = (context.parent as any)?.mediaType;
          if (mediaType !== 'audio' && !embedUrl) {
            return 'Embed URL is required for streaming platforms';
          }
          
          // Validate URL format based on media type
          if (embedUrl && mediaType === 'spotify' && !embedUrl.includes('spotify.com')) {
            return 'Please provide a valid Spotify URL';
          }
          if (embedUrl && mediaType === 'youtube' && !embedUrl.includes('youtube.com') && !embedUrl.includes('youtu.be')) {
            return 'Please provide a valid YouTube URL';
          }
          if (embedUrl && mediaType === 'soundcloud' && !embedUrl.includes('soundcloud.com')) {
            return 'Please provide a valid SoundCloud URL';
          }
          
          return true;
        }),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'Duration in format "mm:ss" (e.g., "3:45")',
      placeholder: '3:45',
      validation: (Rule) => 
        Rule.custom((duration) => {
          if (duration && !/^\d{1,2}:\d{2}$/.test(duration)) {
            return 'Duration must be in format "mm:ss" (e.g., "3:45")';
          }
          return true;
        }),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Optional description or notes about the media',
    }),
    defineField({
      name: 'autoplay',
      title: 'Autoplay',
      type: 'boolean',
      description: 'Start playing automatically (may not work on all browsers)',
      initialValue: false,
    }),
    defineField({
      name: 'showControls',
      title: 'Show Controls',
      type: 'boolean',
      description: 'Show player controls',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      artist: 'artist',
      mediaType: 'mediaType',
      embedUrl: 'embedUrl',
      audioFile: 'audioFile',
    },
    prepare(selection) {
      const { title, artist, mediaType, embedUrl, audioFile } = selection;
      
      const mediaEmojis = {
        audio: '🎵',
        spotify: '🎧',
        youtube: '📺',
        soundcloud: '🔊',
      };
      
      const displayTitle = title || 'Untitled Media';
      const subtitle = artist ? `by ${artist}` : mediaType.charAt(0).toUpperCase() + mediaType.slice(1);
      
      return {
        title: displayTitle,
        subtitle: subtitle,
        media: () => mediaEmojis[mediaType as keyof typeof mediaEmojis] || '🎵',
      };
    },
  },
});