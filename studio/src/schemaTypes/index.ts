// Documents
import post from './documents/post'
import landingPage from './documents/landingPage'
import author from './documents/author'
import category from './documents/category'

// Objects
import blockContent from './objects/blockContent'

// Rich Blocks
import columnBlock from './objects/blocks/columnBlock'
import calloutBlock from './objects/blocks/calloutBlock'
import chartBlock from './objects/blocks/chartBlock'
import audioBlock from './objects/blocks/audioBlock'
import codeBlock from './objects/blocks/codeBlock'
import tabsBlock from './objects/blocks/tabsBlock'
import accordionBlock from './objects/blocks/accordionBlock'
import imageGalleryBlock from './objects/blocks/imageGalleryBlock'
import quoteBlock from './objects/blocks/quoteBlock'
import comparisonBlock from './objects/blocks/comparisonBlock'
import timelineBlock from './objects/blocks/timelineBlock'

// Landing Page Sections
import heroSection from './objects/sections/heroSection'
import featuresSection from './objects/sections/featuresSection'
import pricingSection from './objects/sections/pricingSection'
import testimonialsSection from './objects/sections/testimonialsSection'
import statsSection from './objects/sections/statsSection'
import faqSection from './objects/sections/faqSection'
import ctaSection from './objects/sections/ctaSection'

// Export an array of all the schema types
export const schemaTypes = [
  // Documents
  post,
  landingPage,
  author,
  category,
  
  // Objects
  blockContent,
  
  // Rich Blocks
  columnBlock,
  calloutBlock,
  chartBlock,
  audioBlock,
  codeBlock,
  tabsBlock,
  accordionBlock,
  imageGalleryBlock,
  quoteBlock,
  comparisonBlock,
  timelineBlock,
  
  // Landing Page Sections
  heroSection,
  featuresSection,
  pricingSection,
  testimonialsSection,
  statsSection,
  faqSection,
  ctaSection,
]
