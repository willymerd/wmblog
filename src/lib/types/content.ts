// Base types
export interface SanityImage {
  _id: string;
  url: string;
  alt?: string;
  metadata?: {
    dimensions: {
      width: number;
      height: number;
    };
  };
}

export interface SanityReference {
  _id: string;
  _type: string;
}

export interface Slug {
  current: string;
}

// Author type
export interface Author {
  _id: string;
  name: string;
  slug: Slug;
  image?: SanityImage;
  bio?: any[];
  email?: string;
  socialLinks?: {
    platform: string;
    url: string;
  }[];
}

// Category type
export interface Category {
  _id: string;
  title: string;
  slug: Slug;
  description?: string;
  color?: string;
}

// SEO type
export interface SEO {
  title?: string;
  description?: string;
  image?: SanityImage;
}

// Rich block types
export interface RichBlock {
  _type: string;
  _key: string;
}

export interface ColumnBlock extends RichBlock {
  _type: 'columnBlock';
  columns: number;
  content: any[];
}

export interface CalloutBlock extends RichBlock {
  _type: 'calloutBlock';
  style: 'info' | 'warning' | 'success' | 'error';
  icon?: string;
  content: any[];
}

export interface CodeBlock extends RichBlock {
  _type: 'codeBlock';
  language: string;
  code: string;
  filename?: string;
  highlightLines?: string;
  showLineNumbers?: boolean;
  allowCopy?: boolean;
  caption?: string;
}

export interface AudioBlock extends RichBlock {
  _type: 'audioBlock';
  mediaType: 'audio' | 'spotify' | 'youtube' | 'soundcloud';
  title?: string;
  artist?: string;
  audioFile?: {
    asset: {
      _id: string;
      url: string;
    };
  };
  embedUrl?: string;
  duration?: string;
  description?: string;
  autoplay?: boolean;
  showControls?: boolean;
}

export interface ChartBlock extends RichBlock {
  _type: 'chartBlock';
  title: string;
  chartType: 'bar' | 'line' | 'pie' | 'doughnut' | 'area' | 'scatter';
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
  }[];
  options?: {
    responsive?: boolean;
    maintainAspectRatio?: boolean;
    showLegend?: boolean;
    legendPosition?: 'top' | 'bottom' | 'left' | 'right';
    showTooltips?: boolean;
    animationDuration?: number;
  };
  description?: string;
  dataSource?: string;
}

export interface TabsBlock extends RichBlock {
  _type: 'tabsBlock';
  tabs: {
    label: string;
    icon?: string;
    content: any[];
  }[];
  defaultTab?: number;
  style?: 'default' | 'pills' | 'underline' | 'bordered';
  orientation?: 'horizontal' | 'vertical';
  allowKeyboardNavigation?: boolean;
}

export interface AccordionBlock extends RichBlock {
  _type: 'accordionBlock';
  items: {
    question: string;
    answer: any[];
    defaultOpen?: boolean;
    icon?: string;
  }[];
  allowMultiple?: boolean;
  style?: 'default' | 'bordered' | 'separated' | 'flush';
  iconPosition?: 'left' | 'right';
  animationDuration?: number;
  searchable?: boolean;
}

export interface ImageGalleryBlock extends RichBlock {
  _type: 'imageGalleryBlock';
  layout: 'grid' | 'masonry' | 'carousel';
  images: {
    image: SanityImage;
    caption?: string;
  }[];
}

export interface QuoteBlock extends RichBlock {
  _type: 'quoteBlock';
  quote: string;
  author: string;
  role?: string;
  avatar?: SanityImage;
  style: 'default' | 'highlighted' | 'bordered';
}

export interface ComparisonBlock extends RichBlock {
  _type: 'comparisonBlock';
  beforeImage: SanityImage;
  afterImage: SanityImage;
  beforeText?: string;
  afterText?: string;
}

export interface TimelineBlock extends RichBlock {
  _type: 'timelineBlock';
  steps: {
    title: string;
    description: string;
    date?: string;
    icon?: string;
  }[];
}

// Blog post type
export interface BlogPost {
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title: string;
  slug: Slug;
  publishedAt: string;
  excerpt?: string;
  author: Author;
  mainImage?: SanityImage;
  categories?: Category[];
  content: (RichBlock | any)[];
  seo?: SEO;
}

// Landing page section types
export interface CTA {
  text: string;
  url: string;
  style?: 'primary' | 'secondary' | 'outline';
}

export interface HeroSection {
  _type: 'heroSection';
  _key: string;
  headline: string;
  subheadline?: string;
  image?: SanityImage;
  primaryCta?: CTA;
  secondaryCta?: CTA;
}

export interface FeaturesSection {
  _type: 'featuresSection';
  _key: string;
  title?: string;
  subtitle?: string;
  features: {
    title: string;
    description: string;
    icon?: string;
    image?: SanityImage;
  }[];
}

export interface PricingSection {
  _type: 'pricingSection';
  _key: string;
  title?: string;
  subtitle?: string;
  plans: {
    name: string;
    price: number;
    period: string;
    description?: string;
    features: string[];
    highlighted?: boolean;
    ctaText: string;
    ctaUrl: string;
  }[];
}

export interface TestimonialsSection {
  _type: 'testimonialsSection';
  _key: string;
  title?: string;
  subtitle?: string;
  testimonials: {
    quote: string;
    author: string;
    role?: string;
    company?: string;
    avatar?: SanityImage;
  }[];
}

export interface StatsSection {
  _type: 'statsSection';
  _key: string;
  title?: string;
  subtitle?: string;
  stats: {
    number: string;
    label: string;
    description?: string;
  }[];
}

export interface FAQSection {
  _type: 'faqSection';
  _key: string;
  title?: string;
  subtitle?: string;
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface CTASection {
  _type: 'ctaSection';
  _key: string;
  headline: string;
  subheadline?: string;
  primaryCta?: CTA;
  secondaryCta?: CTA;
  backgroundImage?: SanityImage;
}

export type PageSection = 
  | HeroSection 
  | FeaturesSection 
  | PricingSection 
  | TestimonialsSection 
  | StatsSection 
  | FAQSection 
  | CTASection;

// Landing page type
export interface LandingPage {
  _id: string;
  _createdAt: string;
  _updatedAt?: string;
  title: string;
  slug: Slug;
  description?: string;
  sections: PageSection[];
  seo?: SEO;
}

// Site settings type
export interface SiteSettings {
  title: string;
  description: string;
  logo?: SanityImage;
  favicon?: SanityImage;
  socialLinks?: {
    platform: string;
    url: string;
  }[];
  seo?: SEO;
}