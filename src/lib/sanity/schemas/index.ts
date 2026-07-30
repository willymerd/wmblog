import { timelineBlock } from './blocks/timelineBlock';

import { comparisonBlock } from './blocks/comparisonBlock';

import { quoteBlock } from './blocks/quoteBlock';

import { imageGalleryBlock } from './blocks/imageGalleryBlock';

import { accordionBlock } from './blocks/accordionBlock';

import { tabsBlock } from './blocks/tabsBlock';

import { chartBlock } from './blocks/chartBlock';

import { audioBlock } from './blocks/audioBlock';

import { codeBlock } from './blocks/codeBlock';

import { calloutBlock } from './blocks/calloutBlock';

import { columnBlock } from './blocks/columnBlock';

import { siteSettings } from './siteSettings';

import { category } from './category';

import { author } from './author';

import { landingPage } from './page';

import { post } from './post';
import { ctaSection } from './sections/ctaSection';
import { faqSection } from './sections/faqSection';
import { statsSection } from './sections/statsSection';
import { testimonialsSection } from './sections/testimonialsSection';
import { pricingSection } from './sections/pricingSection';
import { featuresSection } from './sections/featuresSection';
import { heroSection } from './sections/heroSection';

// Document types
export { post } from './post';
export { landingPage } from './page';
export { author } from './author';
export { category } from './category';
export { siteSettings } from './siteSettings';

// Rich block types
export { columnBlock } from './blocks/columnBlock';
export { calloutBlock } from './blocks/calloutBlock';
export { codeBlock } from './blocks/codeBlock';
export { audioBlock } from './blocks/audioBlock';
export { chartBlock } from './blocks/chartBlock';
export { tabsBlock } from './blocks/tabsBlock';
export { accordionBlock } from './blocks/accordionBlock';
export { imageGalleryBlock } from './blocks/imageGalleryBlock';
export { quoteBlock } from './blocks/quoteBlock';
export { comparisonBlock } from './blocks/comparisonBlock';
export { timelineBlock } from './blocks/timelineBlock';

// Landing page section types
export { heroSection } from './sections/heroSection';
export { featuresSection } from './sections/featuresSection';
export { pricingSection } from './sections/pricingSection';
export { testimonialsSection } from './sections/testimonialsSection';
export { statsSection } from './sections/statsSection';
export { faqSection } from './sections/faqSection';
export { ctaSection } from './sections/ctaSection';

// Block types
export type { BlockType } from './blocks';

// Export all schemas for Sanity Studio
export const schemaTypes = [
  // Documents
  post,
  landingPage,
  author,
  category,
  siteSettings,
  
  // Rich blocks
  columnBlock,
  calloutBlock,
  codeBlock,
  audioBlock,
  chartBlock,
  tabsBlock,
  accordionBlock,
  imageGalleryBlock,
  quoteBlock,
  comparisonBlock,
  timelineBlock,
  
  // Landing page sections
  heroSection,
  featuresSection,
  pricingSection,
  testimonialsSection,
  statsSection,
  faqSection,
  ctaSection,
];