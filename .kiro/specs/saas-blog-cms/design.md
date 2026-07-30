# Design Document

## Overview

The SaaS Blog CMS is a modern, performance-optimized content management system built on Astro 5 with Sanity CMS integration. The system provides content creators with rich visual editing capabilities through interactive blocks while maintaining excellent performance through static site generation. The architecture leverages the Sanity Astro Clean template as a foundation, extended with shadcn/ui components and Tailwind CSS v4 for rapid development.

## Architecture

### Clean Architecture Principles

The system follows clean architecture principles to ensure maintainability and extensibility:

1. **Separation of Concerns**: Each component has a single responsibility
2. **Dependency Inversion**: High-level modules don't depend on low-level modules
3. **Interface Segregation**: Components depend only on interfaces they use
4. **Single Responsibility**: Each file/component handles one specific task

### High-Level Architecture

```mermaid
graph TB
    A[Content Creator] --> B[Sanity Studio]
    B --> C[Sanity CMS API]
    C --> D[Astro Build Process]
    D --> E[Static HTML/CSS/JS]
    E --> F[Cloudflare Pages]
    F --> G[Global CDN]
    G --> H[End Users]
    
    I[Developer] --> J[Local Development]
    J --> K[GitHub Repository]
    K --> L[Auto Deploy Trigger]
    L --> D
```

### Modular System Design

```mermaid
graph LR
    A[Content Schema] --> B[Data Layer]
    B --> C[Business Logic]
    C --> D[Presentation Layer]
    D --> E[UI Components]
    
    F[Configuration] --> B
    G[Utilities] --> C
    H[Styling System] --> E
```

### Technology Stack

- **Frontend Framework**: Astro 5 with TypeScript
- **Styling**: Tailwind CSS v4 with CSS custom properties
- **UI Components**: shadcn/ui adapted for Astro
- **Content Storage**: Sanity CMS (Headless CMS as Database)
- **Content Management**: Sanity Studio (Admin Interface)
- **Base Template**: sanity-io/sanity-template-astro-clean
- **Deployment**: Cloudflare Pages with R2 storage
- **Build Tool**: Vite (integrated with Astro)

### Content Storage Architecture (Sanity CMS)

```mermaid
graph TB
    A[Content Creator] --> B[Sanity Studio]
    B --> C[Sanity Cloud Database]
    C --> D[GROQ API]
    D --> E[Astro Build Process]
    E --> F[Static HTML Files]
    
    G[Real-time Updates] --> C
    H[Content Versioning] --> C
    I[Media Assets] --> J[Sanity CDN]
    J --> E
```

**Why Sanity CMS over Traditional Database:**
- **No Database Management** - Sanity handles scaling, backups, security
- **Built-in Admin Interface** - Sanity Studio provides rich content editing
- **Real-time Collaboration** - Multiple content creators can work simultaneously  
- **Content Versioning** - Built-in version control and content history
- **Global CDN** - Content and media served from edge locations
- **Developer Experience** - GROQ query language and excellent TypeScript support
- **Cost Effective** - Generous free tier (3 users, unlimited API calls, 10GB/month)

## Components and Interfaces

### Core Components

#### 1. Rich Block System
```typescript
interface RichBlock {
  _type: string;
  _key: string;
  content?: any;
  config?: BlockConfig;
}

interface BlockConfig {
  columns?: number;
  style?: 'default' | 'info' | 'warning' | 'success';
  icon?: string;
  chartType?: 'bar' | 'line' | 'pie';
}
```

#### 2. Content Collections
```typescript
interface BlogPost {
  title: string;
  slug: string;
  publishedAt: Date;
  author: Author;
  excerpt: string;
  content: RichBlock[];
  seo: SEOConfig;
}

interface LandingPage {
  title: string;
  slug: string;
  sections: PageSection[];
  seo: SEOConfig;
}
```

#### 3. Page Sections (Flexible Composition)
```typescript
interface PageSection {
  _type: 'hero' | 'features' | 'pricing' | 'testimonials' | 'stats' | 'faq' | 'cta';
  _key: string;
  config: SectionConfig;
}

interface LandingPage {
  title: string;
  slug: string;
  sections: PageSection[]; // Array yang bisa diatur bebas - mix, match, reorder
  seo: SEOConfig;
}

// Example: Custom landing page composition
const customLandingPage = {
  sections: [
    { _type: 'hero', config: { ... } },
    { _type: 'features', config: { ... } },
    { _type: 'cta', config: { ... } },        // CTA di tengah
    { _type: 'testimonials', config: { ... } },
    { _type: 'pricing', config: { ... } },
    { _type: 'faq', config: { ... } },
    { _type: 'cta', config: { ... } }         // CTA lagi di akhir
  ]
}
```
```

### Component Architecture

#### Astro Components
- `RichBlockRenderer.astro` - Main block rendering component
- `ColumnBlock.astro` - Multi-column layout component
- `CalloutBlock.astro` - Styled announcement boxes
- `ChartBlock.astro` - Chart.js integration component
- `AudioBlock.astro` - Media embed component
- `CodeBlock.astro` - Syntax highlighted code blocks
- `TabsBlock.astro` - Interactive tabbed content
- `AccordionBlock.astro` - Collapsible FAQ/accordion
- `ImageGalleryBlock.astro` - Photo galleries with lightbox
- `QuoteBlock.astro` - Styled quotes and testimonials
- `ComparisonBlock.astro` - Before/after image comparisons
- `TimelineBlock.astro` - Process steps and timelines

#### shadcn/ui Components (Adapted)
- `Button.astro` - CTA buttons with variants
- `Card.astro` - Content cards for features/testimonials
- `Chart.astro` - Wrapper for Chart.js integration
- `AudioPlayer.astro` - Custom audio player interface

## Data Models

### Sanity Schemas

#### Post Schema
```javascript
export default {
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' }
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        { type: 'columnBlock' },
        { type: 'calloutBlock' },
        { type: 'chartBlock' },
        { type: 'audioBlock' },
        { type: 'codeBlock' },
        { type: 'tabsBlock' },
        { type: 'accordionBlock' },
        { type: 'imageGalleryBlock' },
        { type: 'quoteBlock' },
        { type: 'comparisonBlock' },
        { type: 'timelineBlock' },
        { type: 'block' }
      ]
    }
  ]
}
```

#### Rich Block Schemas
```javascript
// Column Block
export const columnBlock = {
  name: 'columnBlock',
  title: 'Column Layout',
  type: 'object',
  fields: [
    {
      name: 'columns',
      title: 'Number of Columns',
      type: 'number',
      options: { list: [2, 3, 4] }
    },
    {
      name: 'content',
      title: 'Column Content',
      type: 'array',
      of: [{ type: 'block' }]
    }
  ]
}

// Callout Block
export const calloutBlock = {
  name: 'calloutBlock',
  title: 'Callout',
  type: 'object',
  fields: [
    {
      name: 'style',
      title: 'Style',
      type: 'string',
      options: {
        list: ['info', 'warning', 'success', 'error']
      }
    },
    {
      name: 'icon',
      title: 'Icon',
      type: 'string'
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{ type: 'block' }]
    }
  ]
}

// Enhanced Visual Blocks for Rich Content
export const tabsBlock = {
  name: 'tabsBlock',
  title: 'Tabs Container',
  type: 'object',
  fields: [
    {
      name: 'tabs',
      title: 'Tabs',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', title: 'Tab Label', type: 'string' },
          { name: 'content', title: 'Tab Content', type: 'array', of: [{ type: 'block' }] }
        ]
      }]
    }
  ]
}

export const accordionBlock = {
  name: 'accordionBlock',
  title: 'Accordion/FAQ',
  type: 'object',
  fields: [
    {
      name: 'items',
      title: 'Accordion Items',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'question', title: 'Question/Title', type: 'string' },
          { name: 'answer', title: 'Answer/Content', type: 'array', of: [{ type: 'block' }] }
        ]
      }]
    }
  ]
}

export const imageGalleryBlock = {
  name: 'imageGalleryBlock',
  title: 'Image Gallery',
  type: 'object',
  fields: [
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'image', title: 'Image', type: 'image' },
          { name: 'caption', title: 'Caption', type: 'string' },
          { name: 'alt', title: 'Alt Text', type: 'string' }
        ]
      }]
    },
    {
      name: 'layout',
      title: 'Gallery Layout',
      type: 'string',
      options: { list: ['grid', 'masonry', 'carousel'] }
    }
  ]
}

export const quoteBlock = {
  name: 'quoteBlock',
  title: 'Quote/Testimonial',
  type: 'object',
  fields: [
    { name: 'quote', title: 'Quote Text', type: 'text' },
    { name: 'author', title: 'Author', type: 'string' },
    { name: 'role', title: 'Author Role', type: 'string' },
    { name: 'avatar', title: 'Author Avatar', type: 'image' },
    { name: 'style', title: 'Quote Style', type: 'string', options: { list: ['default', 'highlighted', 'bordered'] } }
  ]
}

export const comparisonBlock = {
  name: 'comparisonBlock',
  title: 'Before/After Comparison',
  type: 'object',
  fields: [
    { name: 'beforeImage', title: 'Before Image', type: 'image' },
    { name: 'afterImage', title: 'After Image', type: 'image' },
    { name: 'beforeText', title: 'Before Description', type: 'text' },
    { name: 'afterText', title: 'After Description', type: 'text' }
  ]
}

export const timelineBlock = {
  name: 'timelineBlock',
  title: 'Timeline/Process',
  type: 'object',
  fields: [
    {
      name: 'steps',
      title: 'Timeline Steps',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'title', title: 'Step Title', type: 'string' },
          { name: 'description', title: 'Description', type: 'text' },
          { name: 'date', title: 'Date (optional)', type: 'string' },
          { name: 'icon', title: 'Icon', type: 'string' }
        ]
      }]
    }
  ]
}
```

#### Landing Page Schema (Flexible Sections)
```javascript
export const landingPage = {
  name: 'landingPage',
  title: 'Landing Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Page Title',
      type: 'string'
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title' }
    },
    {
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      of: [
        { type: 'heroSection' },
        { type: 'featuresSection' },
        { type: 'pricingSection' },
        { type: 'testimonialsSection' },
        { type: 'statsSection' },
        { type: 'faqSection' },
        { type: 'ctaSection' }
      ],
      options: {
        insertMenu: {
          groups: [
            {
              name: 'headers',
              title: 'Headers & CTAs',
              of: ['heroSection', 'ctaSection']
            },
            {
              name: 'content',
              title: 'Content Sections',
              of: ['featuresSection', 'testimonialsSection', 'statsSection']
            },
            {
              name: 'conversion',
              title: 'Conversion',
              of: ['pricingSection', 'faqSection']
            }
          ]
        }
      }
    }
  ]
}
```

Dengan sistem ini, di Sanity Studio Anda akan bisa:
- **Drag & drop** section order
- **Add/remove** section sesuai kebutuhan
- **Duplicate** section yang sama
- **Customize** setiap section secara independent

### Astro Content Collections

```typescript
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    publishedAt: z.date(),
    author: z.string(),
    excerpt: z.string(),
    content: z.array(z.any())
  })
});

const pages = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    sections: z.array(z.any())
  })
});

export const collections = { posts, pages };
```
## Correctn
ess Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

After analyzing all acceptance criteria, several properties can be consolidated to eliminate redundancy:

- Column and feature grid rendering can be combined into a single layout property
- Multiple styling properties (Tailwind, responsive, theming) can be unified into a comprehensive styling property
- Block rendering properties can be consolidated to cover all block types

### Core Properties

**Property 1: Rich block rendering consistency**
*For any* rich block configuration (column, callout, chart, audio, code, tabs, accordion, gallery, quote, comparison, timeline), the rendered output should contain the correct HTML structure, CSS classes, and data attributes corresponding to the block type and configuration
**Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 1.10, 1.11**

**Property 2: Nested block handling**
*For any* nested block structure with arbitrary depth, the rendering system should process all blocks without errors and maintain proper HTML nesting
**Validates: Requirements 2.5**

**Property 3: Landing page section rendering**
*For any* landing page section configuration (hero, features, pricing, testimonials, stats), the rendered output should contain all required elements and proper structure for the section type
**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

**Property 4: Performance constraint compliance**
*For any* generated page, the static HTML output should be under 50kb in size while maintaining all functionality
**Validates: Requirements 5.1**

**Property 5: Responsive design implementation**
*For any* component or page, the rendered output should include mobile-first responsive classes and dark mode CSS custom properties
**Validates: Requirements 5.3, 7.3, 7.5**

**Property 6: Component library integration**
*For any* shadcn/ui component usage, the rendered output should include proper Tailwind CSS classes, accessibility attributes, and expected HTML structure
**Validates: Requirements 7.1, 7.2, 7.4**

## Error Handling

### Content Validation
- **Invalid Block Types**: Gracefully handle unknown block types by rendering a fallback component
- **Missing Required Fields**: Provide default values for missing block configuration properties
- **Malformed Content**: Sanitize and validate all user-generated content before rendering

### Build Process
- **Missing Dependencies**: Clear error messages for missing Sanity content or API connectivity issues
- **Asset Loading**: Fallback handling for missing images or media files
- **Schema Validation**: Runtime validation of content against expected schemas

### Performance Safeguards
- **Large Content**: Implement pagination or lazy loading for large content collections
- **Heavy Assets**: Optimize and compress images and media files automatically
- **Build Timeouts**: Graceful handling of long build processes with progress indicators

## Testing Strategy

### Dual Testing Approach

The system will implement both unit testing and property-based testing to ensure comprehensive coverage:

- **Unit tests** verify specific examples, edge cases, and error conditions
- **Property tests** verify universal properties that should hold across all inputs
- Together they provide comprehensive coverage: unit tests catch concrete bugs, property tests verify general correctness

### Unit Testing Requirements

Unit tests will cover:
- Specific examples that demonstrate correct behavior for each block type
- Integration points between Astro components and Sanity data
- Error handling scenarios with malformed or missing data
- Build process validation with known content structures

### Property-Based Testing Requirements

**Testing Library**: fast-check for TypeScript/JavaScript property-based testing
**Configuration**: Each property-based test will run a minimum of 100 iterations
**Tagging**: Each property-based test will include a comment with the format: `**Feature: saas-blog-cms, Property {number}: {property_text}**`

**Property Test Implementation**:
- Property 1: Generate random block configurations and verify rendering consistency
- Property 2: Generate nested block structures and verify error-free processing
- Property 3: Generate landing page sections and verify complete element rendering
- Property 4: Generate page content and verify file size constraints
- Property 5: Generate components and verify responsive/theming implementation
- Property 6: Generate component usage and verify shadcn/ui integration

Each correctness property will be implemented by a single property-based test that validates the universal behavior across all valid inputs.

### Integration Testing

- **Sanity Integration**: Verify content fetching and schema validation
- **Build Pipeline**: Test complete build process from content to static files
- **Component Rendering**: Test Astro component rendering with various content types

## Implementation Architecture

### File Structure (Organized for Maintainability)
```
src/
├── components/                    # UI Components (Reusable)
│   ├── blocks/                   # Content Block Components
│   │   ├── ColumnBlock.astro
│   │   ├── CalloutBlock.astro
│   │   ├── ChartBlock.astro
│   │   ├── AudioBlock.astro
│   │   ├── CodeBlock.astro
│   │   ├── TabsBlock.astro
│   │   ├── AccordionBlock.astro
│   │   ├── ImageGalleryBlock.astro
│   │   ├── QuoteBlock.astro
│   │   ├── ComparisonBlock.astro
│   │   └── TimelineBlock.astro
│   ├── sections/                 # Landing Page Sections
│   │   ├── HeroSection.astro
│   │   ├── FeaturesSection.astro
│   │   ├── PricingSection.astro
│   │   ├── TestimonialsSection.astro
│   │   └── StatsSection.astro
│   ├── ui/                       # Base UI Components (shadcn/ui)
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── Chart.astro
│   │   └── AudioPlayer.astro
│   └── layout/                   # Layout Components
│       ├── BaseLayout.astro
│       ├── BlogLayout.astro
│       └── LandingLayout.astro
├── content/                      # Content Configuration
│   └── config.ts                # Astro content collections
├── lib/                         # Business Logic & Utilities
│   ├── sanity/                  # Sanity Integration
│   │   ├── client.ts           # Sanity client configuration
│   │   ├── queries.ts          # GROQ queries
│   │   └── schemas/            # Content schemas
│   │       ├── post.ts
│   │       ├── page.ts
│   │       └── blocks/         # Block schemas
│   ├── utils/                   # Utility Functions
│   │   ├── content.ts          # Content processing
│   │   ├── formatting.ts       # Text/date formatting
│   │   └── validation.ts       # Data validation
│   └── types/                   # TypeScript Definitions
│       ├── content.ts          # Content type definitions
│       └── components.ts       # Component prop types
├── pages/                       # Astro Pages (Routing)
│   ├── [slug].astro           # Dynamic landing pages
│   ├── blog/
│   │   ├── index.astro        # Blog listing
│   │   └── [slug].astro       # Blog post pages
│   └── index.astro            # Homepage
├── styles/                      # Styling System
│   ├── globals.css            # Global styles & CSS variables
│   ├── components.css         # Component-specific styles
│   └── utilities.css          # Custom Tailwind utilities
└── config/                      # Configuration Files
    ├── astro.config.mjs       # Astro configuration
    ├── sanity.config.ts       # Sanity Studio config
    ├── tailwind.config.js     # Tailwind configuration
    └── wrangler.toml          # Cloudflare deployment
```

### Maintainability Features

#### 1. **Modular Component System**
- Each block type has its own file
- Consistent naming convention
- Clear separation between blocks, sections, and UI components
- Easy to add new components without affecting existing ones

#### 2. **Configuration-Driven**
- All schemas centralized in `/lib/sanity/schemas/`
- Environment variables in `.env` files
- Build configuration in dedicated config files
- Easy to modify without touching core logic

#### 3. **Type Safety**
- TypeScript throughout the entire codebase
- Strict type definitions for all content structures
- Interface-based component props
- Compile-time error catching

#### 4. **Utility-First Approach**
- Reusable utility functions in `/lib/utils/`
- Consistent data processing patterns
- Centralized validation logic
- Easy to test and maintain

#### 5. **Clear Separation of Concerns**
```typescript
// Example: Clean separation
// 1. Schema Definition (lib/sanity/schemas/blocks/callout.ts)
export const calloutSchema = { /* schema definition */ }

// 2. Type Definition (lib/types/content.ts)
export interface CalloutBlock { /* type definition */ }

// 3. Business Logic (lib/utils/content.ts)
export function processCalloutBlock(block: CalloutBlock) { /* processing */ }

// 4. UI Component (components/blocks/CalloutBlock.astro)
// Pure presentation logic only
```

### Configuration Files
- `astro.config.mjs` - Astro configuration with Tailwind and content collections
- `sanity.config.ts` - Sanity Studio configuration with custom schemas
- `tailwind.config.js` - Tailwind CSS v4 configuration with custom properties
- `wrangler.toml` - Cloudflare Pages deployment configuration
- `.env.example` - Environment variable template

### Development Workflow
1. **Local Development**: `npm run dev` starts Astro dev server and Sanity Studio
2. **Content Creation**: Use Sanity Studio for content management with live preview
3. **Build Process**: `npm run build` generates optimized static files
4. **Deployment**: `npm run deploy` triggers Cloudflare Pages deployment
5. **Testing**: `npm run test` executes both unit and property-based tests

### Future-Proofing Strategy

#### Easy to Extend
- **Add New Block Types**: Create new file in `/components/blocks/` + schema in `/lib/sanity/schemas/blocks/`
- **Add New Sections**: Create new file in `/components/sections/` + add to page schema
- **Modify Styling**: Update Tailwind config or CSS variables in `/styles/globals.css`
- **Change CMS**: Swap Sanity client in `/lib/sanity/client.ts` without touching components

#### Easy to Debug
- **Clear Error Messages**: Validation at schema level catches issues early
- **Type Safety**: TypeScript prevents runtime errors
- **Modular Testing**: Each component can be tested independently
- **Logging**: Centralized logging utilities for troubleshooting

#### Easy to Collaborate
- **Consistent Patterns**: All components follow same structure
- **Documentation**: JSDoc comments on all public functions
- **Naming Conventions**: Clear, descriptive names throughout
- **Code Organization**: Logical folder structure mirrors mental model