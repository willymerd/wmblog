import { sanityClient, isSanityConfigured } from "../lib/sanity/client";
import type { PortableTextBlock } from "@portabletext/types";
import groq from "groq";

export interface Post {
  _type: "post";
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title?: string;
  slug: {
    current: string;
    _type: "slug";
  };
  publishedAt?: string;
  excerpt?: string;
  mainImage?: {
    asset: {
      _id: string;
      url: string;
      metadata?: {
        dimensions: {
          width: number;
          height: number;
        };
      };
    };
    alt?: string;
  };
  author?: {
    _id: string;
    name: string;
    image?: any;
    bio?: string;
  };
  categories?: Array<{
    _id: string;
    title: string;
    slug: {
      current: string;
    };
  }>;
  content?: any[]; // Changed from PortableTextBlock[] to any[] for flexibility
  seo?: {
    title?: string;
    description?: string;
    image?: {
      asset: {
        _id: string;
        url: string;
      };
    };
  };
}

export async function getPosts(): Promise<Post[]> {
  // Return empty array if Sanity is not properly configured
  if (!isSanityConfigured()) {
    console.warn('Sanity is not configured. Using demo project fallback.');
    return [];
  }

  try {
    return await sanityClient.fetch(
      groq`*[_type == "post" && defined(slug.current)] | order(_createdAt desc) {
        _id,
        _createdAt,
        title,
        slug,
        publishedAt,
        excerpt,
        author->{
          _id,
          name,
          image
        },
        mainImage{
          asset->{
            _id,
            url,
            metadata {
              dimensions
            }
          },
          alt
        },
        categories[]->{
          _id,
          title,
          slug
        }
      }`
    );
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  // Return null if Sanity is not properly configured
  if (!isSanityConfigured()) {
    console.warn('Sanity is not configured. Using demo project fallback.');
    return null;
  }

  try {
    return await sanityClient.fetch(
      groq`*[_type == "post" && slug.current == $slug][0] {
        _id,
        _createdAt,
        _updatedAt,
        title,
        slug,
        publishedAt,
        excerpt,
        author->{
          _id,
          name,
          image,
          bio
        },
        mainImage{
          asset->{
            _id,
            url,
            metadata {
              dimensions
            }
          },
          alt
        },
        categories[]->{
          _id,
          title,
          slug
        },
        content[] {
          ...,
          _type == "columnBlock" => {
            _type,
            _key,
            columns,
            content[] {
              ...,
              markDefs[] {
                ...,
                _type == "link" => {
                  ...,
                  "url": @.href
                }
              }
            }
          },
          _type == "calloutBlock" => {
            _type,
            _key,
            style,
            icon,
            content[] {
              ...,
              markDefs[] {
                ...,
                _type == "link" => {
                  ...,
                  "url": @.href
                }
              }
            }
          },
          _type == "codeBlock" => {
            _type,
            _key,
            language,
            code,
            filename,
            highlightLines,
            showLineNumbers,
            allowCopy,
            caption
          },
          _type == "audioBlock" => {
            _type,
            _key,
            mediaType,
            title,
            artist,
            audioFile {
              asset->{
                _id,
                url
              }
            },
            embedUrl,
            duration,
            description,
            autoplay,
            showControls
          },
          _type == "chartBlock" => {
            _type,
            _key,
            title,
            chartType,
            labels,
            datasets[] {
              label,
              data,
              backgroundColor,
              borderColor,
              borderWidth
            },
            options {
              responsive,
              maintainAspectRatio,
              showLegend,
              legendPosition,
              showTooltips,
              animationDuration
            },
            description,
            dataSource
          },
          _type == "tabsBlock" => {
            _type,
            _key,
            tabs[] {
              label,
              content[] {
                ...,
                markDefs[] {
                  ...,
                  _type == "link" => {
                    ...,
                    "url": @.href
                  }
                }
              }
            }
          },
          _type == "accordionBlock" => {
            _type,
            _key,
            items[] {
              question,
              answer[] {
                ...,
                markDefs[] {
                  ...,
                  _type == "link" => {
                    ...,
                    "url": @.href
                  }
                }
              }
            }
          },
          _type == "imageGalleryBlock" => {
            _type,
            _key,
            layout,
            images[] {
              image {
                asset->{
                  _id,
                  url,
                  metadata {
                    dimensions
                  }
                },
                alt
              },
              caption
            }
          },
          _type == "quoteBlock" => {
            _type,
            _key,
            quote,
            author,
            role,
            avatar {
              asset->{
                _id,
                url
              }
            },
            style
          },
          _type == "comparisonBlock" => {
            _type,
            _key,
            beforeImage {
              asset->{
                _id,
                url,
                metadata {
                  dimensions
                }
              },
              alt
            },
            afterImage {
              asset->{
                _id,
                url,
                metadata {
                  dimensions
                }
              },
              alt
            },
            beforeText,
            afterText
          },
          _type == "timelineBlock" => {
            _type,
            _key,
            steps[] {
              title,
              description,
              date,
              icon
            }
          }
        },
        seo {
          title,
          description,
          image {
            asset->{
              _id,
              url
            }
          }
        }
      }`,
      {
        slug,
      }
    );
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

