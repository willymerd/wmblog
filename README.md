# 🚀 SaaS Blog CMS

A modern, high-performance blog and landing page system built with **Astro 5**, **Tailwind CSS v4**, and **Sanity CMS**. Features rich content blocks, responsive design, dark mode, and deployment-ready configuration for Cloudflare Pages.

![SaaS Blog CMS](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=SaaS+Blog+CMS)

## ✨ Features

### 🎨 **Modern Tech Stack**
- **Astro 5** - Zero JS by default, optimal performance
- **Tailwind CSS v4** - Latest utility-first CSS framework
- **TypeScript** - Full type safety
- **Sanity CMS** - Headless CMS with real-time collaboration
- **Cloudflare Pages** - Global edge deployment

### 📝 **Rich Content Blocks**
- **Callouts & Alerts** - Info, warning, success, error variants
- **Code Blocks** - Syntax highlighting for 50+ languages
- **Interactive Charts** - Bar, line, pie charts with Chart.js
- **Tabs & Accordions** - Organized content with smooth animations
- **Media Galleries** - Grid, masonry, carousel layouts with lightbox
- **Timelines** - Visual progress indicators
- **Audio/Video Embeds** - Spotify, YouTube integration
- **Comparison Blocks** - Before/after image sliders
- **Quote Blocks** - Styled testimonials with avatars

### 🏗️ **Landing Page Sections**
- **Hero Sections** - Eye-catching headers with dual CTAs
- **Features Showcase** - 3-6 column grid layouts
- **Pricing Tables** - Multiple plans with highlighting
- **Testimonials** - Customer feedback carousels
- **Stats Counters** - Animated number displays
- **FAQ Sections** - Collapsible Q&A
- **CTA Sections** - Conversion-focused call-to-actions

### 🎯 **Developer Experience**
- **Component-Based Architecture** - Reusable, maintainable code
- **Type Safety** - Full TypeScript integration
- **Dark Mode** - Smooth theme switching with persistence
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Meta tags, Open Graph, structured data
- **Performance First** - Optimized builds, lazy loading
- **Accessibility** - WCAG compliant, keyboard navigation

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** - Comes with Node.js
- **Git** - [Download here](https://git-scm.com/)

### 1. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/saas-blog-cms.git
cd saas-blog-cms

# Run the setup script
npm run setup

# Or manually:
npm install
cp .env.example .env
```

### 2. Configure Environment

Update `.env` with your Sanity project details:

```env
PUBLIC_SANITY_PROJECT_ID=your_project_id
PUBLIC_SANITY_DATASET=production
PUBLIC_SANITY_API_VERSION=2024-12-08
```

### 3. Start Development

```bash
# Start Astro dev server
npm run dev

# Start both Astro and Sanity Studio
npm run dev:all

# Start only Sanity Studio
npm run studio
```

Visit:
- **Website**: http://localhost:4321
- **Sanity Studio**: http://localhost:3333 (if configured)

## 📁 Project Structure

```
saas-blog-cms/
├── src/
│   ├── components/          # Reusable components
│   │   ├── blocks/         # Rich content blocks
│   │   ├── sections/       # Landing page sections
│   │   └── ui/            # Base UI components
│   ├── layouts/            # Page layouts
│   ├── pages/              # Astro pages and routing
│   ├── lib/                # Utilities and configurations
│   │   ├── sanity/        # Sanity schemas and queries
│   │   ├── types/         # TypeScript type definitions
│   │   └── utils/         # Helper functions
│   └── styles/             # Global styles and themes
├── studio/                 # Sanity Studio configuration
├── scripts/                # Build and deployment scripts
├── .github/workflows/      # GitHub Actions CI/CD
└── public/                 # Static assets
```

## 🎨 Customization

### Adding New Content Blocks

1. **Create the schema** in `src/lib/sanity/schemas/blocks/`
2. **Build the component** in `src/components/blocks/`
3. **Register in RichBlockRenderer** in `src/components/blocks/RichBlockRenderer.astro`

Example:

```typescript
// src/lib/sanity/schemas/blocks/customBlock.ts
export default {
  name: 'customBlock',
  title: 'Custom Block',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
  ],
}
```

```astro
<!-- src/components/blocks/CustomBlock.astro -->
---
export interface Props {
  title: string;
}

const { title } = Astro.props;
---

<div class="custom-block">
  <h3>{title}</h3>
</div>
```

### Styling and Theming

The project uses **Tailwind CSS v4** with CSS custom properties for theming:

```css
/* src/styles/globals.css */
:root {
  --color-primary: 59 130 246; /* blue-500 */
  --color-secondary: 107 114 128; /* gray-500 */
  /* ... more custom properties */
}

.dark {
  --color-background: 2 6 23; /* slate-950 */
  --color-foreground: 248 250 252; /* slate-50 */
  /* ... dark mode overrides */
}
```

### Adding New Landing Page Sections

1. **Create the schema** in `src/lib/sanity/schemas/sections/`
2. **Build the component** in `src/components/sections/`
3. **Register in landing page** routing

## 🚀 Deployment

### Cloudflare Pages (Recommended)

1. **Setup Cloudflare Pages project**
2. **Configure environment variables** in Cloudflare dashboard
3. **Deploy using script**:

```bash
# Deploy to production
npm run deploy

# Deploy to preview
npm run deploy:preview

# Use deployment script with options
./scripts/deploy.sh production --skip-tests
```

### Manual Deployment

```bash
# Build the project
npm run build

# Deploy using Wrangler CLI
wrangler pages deploy dist
```

### GitHub Actions

The project includes automated deployment via GitHub Actions. Set these secrets in your repository:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `PUBLIC_SANITY_PROJECT_ID`
- `PUBLIC_SANITY_DATASET`

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests once
npm run test:run

# Run with coverage
npm run test:coverage

# Run with UI
npm run test:ui
```

## 🔧 Development Scripts

```bash
# Development
npm run dev              # Start Astro dev server
npm run dev:all          # Start Astro + Sanity Studio
npm run studio           # Start Sanity Studio only

# Building
npm run build            # Build for production
npm run preview          # Preview production build
npm run clean            # Clean build artifacts

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint errors
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting
npm run type-check       # Run TypeScript checks

# Deployment
npm run deploy           # Deploy to Cloudflare Pages
npm run setup            # Setup development environment
```

## 📚 Documentation

### Content Management

- **Blog Posts**: Create and manage blog posts through Sanity Studio
- **Landing Pages**: Build custom landing pages with flexible sections
- **Rich Content**: Use various content blocks for engaging content
- **Media Assets**: Upload and manage images, videos, and other media

### SEO and Performance

- **Automatic SEO**: Meta tags, Open Graph, Twitter Cards
- **Performance**: Optimized builds, lazy loading, image optimization
- **Accessibility**: WCAG compliant, keyboard navigation, screen reader support
- **Analytics**: Google Analytics 4 and Cloudflare Web Analytics ready

### Customization Guide

- **Theming**: Customize colors, fonts, and spacing
- **Components**: Create new blocks and sections
- **Layouts**: Modify page layouts and structure
- **Integrations**: Add third-party services and APIs

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style and conventions
- Write tests for new features
- Update documentation as needed
- Ensure all checks pass before submitting PR

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Astro Team** - For the amazing static site generator
- **Tailwind CSS** - For the utility-first CSS framework
- **Sanity** - For the powerful headless CMS
- **Cloudflare** - For the global edge platform
- **Open Source Community** - For the incredible tools and libraries

## 📞 Support

- **Documentation**: [Project Wiki](https://github.com/yourusername/saas-blog-cms/wiki)
- **Issues**: [GitHub Issues](https://github.com/yourusername/saas-blog-cms/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/saas-blog-cms/discussions)
- **Email**: support@your-domain.com

---

**Built with ❤️ using modern web technologies**

[Astro](https://astro.build) • [Tailwind CSS](https://tailwindcss.com) • [Sanity](https://sanity.io) • [TypeScript](https://typescriptlang.org) • [Cloudflare](https://cloudflare.com)