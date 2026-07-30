# Implementation Plan

- [x] 1. Initialize project foundation from Sanity Astro Clean template
  - Clone and setup sanity-io/sanity-template-astro-clean as base
  - Install dependencies: Astro 5, Tailwind CSS v4, TypeScript
  - Configure project structure with organized folders (components, lib, styles, config)
  - Setup environment variables template (.env.example)
  - _Requirements: 8.1, 8.2, 8.3_

- [x] 2. Configure Tailwind CSS v4 and shadcn/ui integration
  - Install and configure Tailwind CSS v4 with Astro
  - Setup CSS custom properties for theming and dark mode
  - Integrate shadcn/ui component library adapted for Astro
  - Create base UI components (Button, Card, Chart, AudioPlayer)
  - _Requirements: 7.1, 7.2, 7.5_

- [ ]* 2.1 Write property test for Tailwind integration
  - **Property 6: Component library integration**
  - **Validates: Requirements 7.1, 7.2, 7.4**

- [x] 3. Setup Sanity CMS configuration and schemas
  - Configure Sanity client and connection utilities
  - Create base content schemas (post, landingPage)
  - Setup Sanity Studio with custom configuration
  - Configure GROQ queries for content fetching
  - _Requirements: 4.2, 8.2_

- [x] 4. Implement core rich block schemas in Sanity
- [x] 4.1 Create column block schema
  - Define columnBlock schema with 2-4 column options
  - Add content array field for nested blocks
  - _Requirements: 1.1_

- [x] 4.2 Create callout block schema
  - Define calloutBlock schema with style variants (info, warning, success, error)
  - Add icon and content fields
  - _Requirements: 1.2_

- [x] 4.3 Create code block schema
  - Define codeBlock schema with language selection (50+ languages)
  - Add code content and syntax highlighting configuration
  - _Requirements: 1.3_

- [x] 4.4 Create media block schemas
  - Define audioBlock schema for Spotify/YouTube embeds
  - Add URL validation and embed configuration
  - _Requirements: 1.4_

- [x] 4.5 Create chart block schema
  - Define chartBlock schema with Chart.js configuration
  - Add chart type options (bar, line, pie) and data fields
  - _Requirements: 1.5_

- [x] 5. Implement enhanced visual block schemas
- [x] 5.1 Create tabs block schema
  - Define tabsBlock schema with array of tab items
  - Add label and content fields for each tab
  - _Requirements: 1.6_

- [x] 5.2 Create accordion block schema
  - Define accordionBlock schema with question/answer pairs
  - Add collapsible configuration options
  - _Requirements: 1.7_

- [x] 5.3 Create image gallery block schema
  - Define imageGalleryBlock schema with image array
  - Add layout options (grid, masonry, carousel)
  - Add caption and alt text fields
  - _Requirements: 1.8_

- [x] 5.4 Create quote block schema
  - Define quoteBlock schema with quote text and author info
  - Add avatar image and style variants
  - _Requirements: 1.9_

- [x] 5.5 Create comparison block schema
  - Define comparisonBlock schema for before/after images
  - Add description fields for both states
  - _Requirements: 1.10_

- [x] 5.6 Create timeline block schema
  - Define timelineBlock schema with step array
  - Add title, description, date, and icon fields
  - _Requirements: 1.11_

- [x] 6. Implement landing page section schemas
- [x] 6.1 Create hero section schema
  - Define heroSection schema with headline, image, and dual CTA buttons
  - Add configuration for button styles and links
  - _Requirements: 3.1_

- [x] 6.2 Create features section schema
  - Define featuresSection schema with 3-6 column grid
  - Add icon, title, and description fields
  - _Requirements: 3.2_

- [x] 6.3 Create pricing section schema
  - Define pricingSection schema with multiple plan options
  - Add pricing table fields and payment integration readiness
  - _Requirements: 3.3_

- [x] 6.4 Create testimonials section schema
  - Define testimonialsSection schema with carousel configuration
  - Add customer feedback, avatar, and role fields
  - _Requirements: 3.4_

- [x] 6.5 Create stats section schema
  - Define statsSection schema with counter components
  - Add numerical data and animation configuration
  - _Requirements: 3.5_

- [x] 6.6 Create FAQ and CTA section schemas
  - Define faqSection schema with accordion items
  - Define ctaSection schema for conversion points
  - _Requirements: 3.5_

- [-] 7. Build core rich block Astro components
- [x] 7.1 Implement ColumnBlock component
  - Create ColumnBlock.astro with responsive grid layout
  - Support 2-4 columns with Tailwind classes
  - Handle nested content rendering
  - _Requirements: 1.1_

- [x] 7.2 Implement CalloutBlock component
  - Create CalloutBlock.astro with style variants
  - Add icon rendering and color schemes
  - Implement accessible markup
  - _Requirements: 1.2_

- [x] 7.3 Implement CodeBlock component
  - Create CodeBlock.astro with syntax highlighting
  - Integrate syntax highlighter library (Shiki/Prism)
  - Support 50+ programming languages
  - _Requirements: 1.3_

- [x] 7.4 Implement AudioBlock component
  - Create AudioBlock.astro for media embeds
  - Support Spotify and YouTube embed URLs
  - Add responsive player styling
  - _Requirements: 1.4_

- [x] 7.5 Implement ChartBlock component
  - Create ChartBlock.astro with Chart.js integration
  - Support bar, line, and pie chart types
  - Add interactive chart configuration
  - _Requirements: 1.5_

- [ ]* 7.6 Write property test for core block rendering
  - **Property 1: Rich block rendering consistency**
  - **Validates: Requirements 1.1, 1.2, 1.3, 1.4, 1.5**

- [ ] 8. Build enhanced visual block Astro components
- [x] 8.1 Implement TabsBlock component
  - Create TabsBlock.astro with interactive tab switching
  - Add smooth transitions and keyboard navigation
  - Style with Tailwind and shadcn/ui patterns
  - _Requirements: 1.6_

- [x] 8.2 Implement AccordionBlock component
  - Create AccordionBlock.astro with expand/collapse functionality
  - Add animation for smooth transitions
  - Implement accessible ARIA attributes
  - _Requirements: 1.7_

- [x] 8.3 Implement ImageGalleryBlock component
  - Create ImageGalleryBlock.astro with multiple layout options
  - Support grid, masonry, and carousel layouts
  - Add lightbox functionality for full-size viewing
  - _Requirements: 1.8_

- [x] 8.4 Implement QuoteBlock component
  - Create QuoteBlock.astro with styled testimonials
  - Add author information and avatar rendering
  - Support multiple style variants
  - _Requirements: 1.9_

- [x] 8.5 Implement ComparisonBlock component
  - Create ComparisonBlock.astro for before/after comparisons
  - Add interactive slider for image comparison
  - Implement responsive image handling
  - _Requirements: 1.10_

- [x] 8.6 Implement TimelineBlock component
  - Create TimelineBlock.astro with visual progression
  - Add step indicators and connecting lines
  - Support icons and date display
  - _Requirements: 1.11_

- [ ]* 8.7 Write property test for enhanced block rendering
  - **Property 1: Rich block rendering consistency (enhanced blocks)**
  - **Validates: Requirements 1.6, 1.7, 1.8, 1.9, 1.10, 1.11**

- [x] 9. Build landing page section Astro components
- [x] 9.1 Implement HeroSection component
  - Create HeroSection.astro with headline and image
  - Add dual CTA button configuration
  - Implement responsive layout
  - _Requirements: 3.1_

- [x] 9.2 Implement FeaturesSection component
  - Create FeaturesSection.astro with grid layout
  - Support 3-6 column configurations
  - Add icon and description rendering
  - _Requirements: 3.2_

- [x] 9.3 Implement PricingSection component
  - Create PricingSection.astro with comparison tables
  - Add multiple plan support
  - Include payment integration placeholders
  - _Requirements: 3.3_

- [x] 9.4 Implement TestimonialsSection component
  - Create TestimonialsSection.astro with carousel
  - Add navigation controls
  - Implement auto-play and manual controls
  - _Requirements: 3.4_

- [x] 9.5 Implement StatsSection component
  - Create StatsSection.astro with animated counters
  - Add number formatting and animation
  - Implement intersection observer for trigger
  - _Requirements: 3.5_

- [x] 9.6 Implement FAQ and CTA sections
  - Create FAQSection.astro with accordion functionality
  - Create CTASection.astro for conversion points
  - Add responsive styling
  - _Requirements: 3.5_

- [ ]* 9.7 Write property test for landing page sections
  - **Property 3: Landing page section rendering**
  - **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5**

- [ ] 10. Create RichBlockRenderer and layout components
- [x] 10.1 Implement RichBlockRenderer component
  - Create RichBlockRenderer.astro as main block dispatcher
  - Add type-based routing to specific block components
  - Handle unknown block types gracefully
  - Support nested block rendering
  - _Requirements: 2.5_

- [ ]* 10.2 Write property test for nested block handling
  - **Property 2: Nested block handling**
  - **Validates: Requirements 2.5**

- [x] 10.3 Create layout components
  - Create BaseLayout.astro with common page structure
  - Create BlogLayout.astro for blog posts
  - Create LandingLayout.astro for landing pages
  - Add SEO meta tags and dark mode toggle
  - _Requirements: 5.3, 7.5_

- [ ]* 10.4 Write property test for responsive design
  - **Property 5: Responsive design implementation**
  - **Validates: Requirements 5.3, 7.3, 7.5**

- [x] 11. Implement Astro pages and routing
- [x] 11.1 Create blog pages
  - Create blog/index.astro for blog listing page
  - Create blog/[slug].astro for dynamic blog post pages
  - Fetch content from Sanity using GROQ queries
  - Implement pagination for blog listing
  - _Requirements: 4.2_

- [x] 11.2 Create landing pages
  - Create [slug].astro for dynamic landing pages
  - Fetch page sections from Sanity
  - Render sections in configured order
  - Support flexible section composition
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_

- [x] 11.3 Create homepage
  - Create index.astro as main entry point
  - Implement homepage layout with featured content
  - Add navigation to blog and landing pages
  - _Requirements: 4.2_

- [x] 12. Implement content utilities and helpers
- [x] 12.1 Create Sanity integration utilities
  - Implement Sanity client configuration in lib/sanity/client.ts
  - Create GROQ query helpers in lib/sanity/queries.ts
  - Add content fetching functions
  - _Requirements: 4.2, 8.2_

- [x] 12.2 Create content processing utilities
  - Implement content transformation functions in lib/utils/content.ts
  - Add validation utilities in lib/utils/validation.ts
  - Create formatting helpers in lib/utils/formatting.ts
  - _Requirements: 4.2_

- [x] 12.3 Define TypeScript types
  - Create content type definitions in lib/types/content.ts
  - Define component prop types in lib/types/components.ts
  - Ensure type safety throughout the application
  - _Requirements: 7.1, 7.2_

- [x] 13. Setup styling system and theming
- [x] 13.1 Configure global styles
  - Create globals.css with CSS custom properties
  - Define color schemes for light and dark modes
  - Add base typography styles
  - _Requirements: 7.5_

- [x] 13.2 Implement dark mode toggle
  - Create dark mode toggle component
  - Add theme persistence to localStorage
  - Implement smooth theme transitions
  - _Requirements: 5.3, 7.5_

- [x] 13.3 Create component-specific styles
  - Add component styles in styles/components.css
  - Create custom Tailwind utilities in styles/utilities.css
  - Ensure consistent styling across all components
  - _Requirements: 7.1, 7.3_

- [x] 14. Configure build and deployment
- [x] 14.1 Setup Astro build configuration
  - Configure astro.config.mjs for optimal static generation
  - Add Tailwind and content collection integrations
  - Setup build optimizations for performance
  - _Requirements: 5.1, 8.3_

- [ ]* 14.2 Write property test for performance constraints
  - **Property 4: Performance constraint compliance**
  - **Validates: Requirements 5.1**

- [x] 14.3 Configure Cloudflare Pages deployment
  - Create wrangler.toml for Cloudflare configuration
  - Setup R2 storage for media assets
  - Configure build commands and environment variables
  - _Requirements: 6.3, 8.5_

- [x] 14.4 Create deployment scripts
  - Add npm scripts for build and deploy
  - Create deployment documentation
  - Setup GitHub Actions for auto-deploy (optional)
  - _Requirements: 6.3_

- [ ] 15. Setup development environment and documentation
- [x] 15.1 Configure development scripts
  - Add npm scripts for dev, build, preview
  - Setup concurrent Astro and Sanity Studio development
  - Configure hot reload for both systems
  - _Requirements: 6.1, 8.4_

- [x] 15.2 Create environment configuration
  - Create .env.example with all required variables
  - Document Sanity project ID and dataset configuration
  - Add Cloudflare API keys placeholders
  - _Requirements: 6.4_

- [x] 15.3 Write project documentation
  - Create README.md with setup instructions
  - Document component usage and customization
  - Add troubleshooting guide
  - _Requirements: 6.1, 6.2_

- [ ] 16. Final integration and testing
- [x] 16.1 Test complete content flow
  - Verify Sanity Studio to Astro build pipeline
  - Test all block types render correctly
  - Validate landing page section composition
  - _Requirements: 4.5_

- [x] 16.2 Verify responsive design and accessibility
  - Test mobile responsiveness across all components
  - Verify dark mode functionality
  - Check accessibility with keyboard navigation
  - _Requirements: 5.3, 7.4_

- [x] 16.3 Performance optimization
  - Verify page sizes are under 50kb
  - Optimize images and media assets
  - Test build times and deployment
  - _Requirements: 5.1_

- [x] 17. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.