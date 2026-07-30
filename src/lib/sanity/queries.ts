import groq from 'groq';
import { sanityClient } from './client';

// Blog post queries
export const POSTS_QUERY = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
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
  }
`;

export const POST_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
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
  }
`;

// Landing page queries
export const LANDING_PAGES_QUERY = groq`
  *[_type == "landingPage" && defined(slug.current)] | order(_createdAt desc) {
    _id,
    _createdAt,
    title,
    slug,
    description,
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
  }
`;

export const LANDING_PAGE_QUERY = groq`
  *[_type == "landingPage" && slug.current == $slug][0] {
    _id,
    _createdAt,
    _updatedAt,
    title,
    slug,
    description,
    sections[] {
      _type,
      _key,
      _type == "heroSection" => {
        headline,
        subheadline,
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
        primaryCta {
          text,
          url,
          style
        },
        secondaryCta {
          text,
          url,
          style
        }
      },
      _type == "featuresSection" => {
        title,
        subtitle,
        features[] {
          title,
          description,
          icon,
          image {
            asset->{
              _id,
              url
            }
          }
        }
      },
      _type == "pricingSection" => {
        title,
        subtitle,
        plans[] {
          name,
          price,
          period,
          description,
          features[],
          highlighted,
          ctaText,
          ctaUrl
        }
      },
      _type == "testimonialsSection" => {
        title,
        subtitle,
        testimonials[] {
          quote,
          author,
          role,
          company,
          avatar {
            asset->{
              _id,
              url
            }
          }
        }
      },
      _type == "statsSection" => {
        title,
        subtitle,
        stats[] {
          number,
          label,
          description
        }
      },
      _type == "faqSection" => {
        title,
        subtitle,
        faqs[] {
          question,
          answer
        }
      },
      _type == "ctaSection" => {
        headline,
        subheadline,
        primaryCta {
          text,
          url,
          style
        },
        secondaryCta {
          text,
          url,
          style
        },
        backgroundImage {
          asset->{
            _id,
            url
          }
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
  }
`;

// Author queries
export const AUTHORS_QUERY = groq`
  *[_type == "author"] | order(name asc) {
    _id,
    name,
    slug,
    image {
      asset->{
        _id,
        url
      }
    },
    bio
  }
`;

// Category queries
export const CATEGORIES_QUERY = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    slug,
    description
  }
`;

// Site settings query
export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    title,
    description,
    logo {
      asset->{
        _id,
        url
      }
    },
    favicon {
      asset->{
        _id,
        url
      }
    },
    socialLinks[] {
      platform,
      url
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
  }
`;

// Query execution helpers
export async function fetchPosts() {
  try {
    return await sanityClient.fetch(POSTS_QUERY);
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export async function fetchPost(slug: string) {
  try {
    return await sanityClient.fetch(POST_QUERY, { slug });
  } catch (error) {
    console.error('Error fetching post:', error);
    return null;
  }
}

export async function fetchLandingPages() {
  try {
    return await sanityClient.fetch(LANDING_PAGES_QUERY);
  } catch (error) {
    console.error('Error fetching landing pages:', error);
    return [];
  }
}

export async function fetchLandingPage(slug: string) {
  try {
    return await sanityClient.fetch(LANDING_PAGE_QUERY, { slug });
  } catch (error) {
    console.error('Error fetching landing page:', error);
    return null;
  }
}

export async function fetchAuthors() {
  try {
    return await sanityClient.fetch(AUTHORS_QUERY);
  } catch (error) {
    console.error('Error fetching authors:', error);
    return [];
  }
}

export async function fetchCategories() {
  try {
    return await sanityClient.fetch(CATEGORIES_QUERY);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export async function fetchSiteSettings() {
  try {
    return await sanityClient.fetch(SITE_SETTINGS_QUERY);
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return null;
  }
}