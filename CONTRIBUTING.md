# Contributing to SaaS Blog CMS

Thank you for your interest in contributing to SaaS Blog CMS! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm (comes with Node.js)
- Git
- Basic knowledge of Astro, TypeScript, and Tailwind CSS

### Development Setup

1. **Fork and clone the repository**:
   ```bash
   git clone https://github.com/yourusername/saas-blog-cms.git
   cd saas-blog-cms
   ```

2. **Install dependencies**:
   ```bash
   npm run setup
   ```

3. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Start development**:
   ```bash
   npm run dev
   ```

## 📋 Development Guidelines

### Code Style

- **TypeScript**: Use TypeScript for all new code
- **ESLint**: Follow the configured ESLint rules
- **Prettier**: Use Prettier for code formatting
- **Naming**: Use descriptive names for variables, functions, and components

### Component Guidelines

1. **Astro Components**: Use `.astro` extension for Astro components
2. **Props Interface**: Define TypeScript interfaces for component props
3. **Accessibility**: Ensure components are accessible (ARIA labels, keyboard navigation)
4. **Responsive**: Make components responsive using Tailwind CSS

Example component structure:
```astro
---
export interface Props {
  title: string;
  description?: string;
  variant?: 'primary' | 'secondary';
}

const { 
  title, 
  description, 
  variant = 'primary' 
} = Astro.props;
---

<div class={`component ${variant === 'primary' ? 'bg-blue-500' : 'bg-gray-500'}`}>
  <h2>{title}</h2>
  {description && <p>{description}</p>}
</div>
```

### Styling Guidelines

1. **Tailwind CSS**: Use Tailwind utility classes
2. **Custom Properties**: Use CSS custom properties for theming
3. **Dark Mode**: Support both light and dark themes
4. **Responsive**: Mobile-first responsive design

### Testing Guidelines

1. **Unit Tests**: Write unit tests for utility functions
2. **Component Tests**: Test component behavior and props
3. **Integration Tests**: Test component interactions
4. **Property-Based Tests**: Use property-based testing for complex logic

Example test:
```typescript
import { describe, it, expect } from 'vitest';
import { formatDate } from '../src/lib/utils/formatting';

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date, 'medium')).toBe('January 15, 2024');
  });
});
```

## 🎯 Types of Contributions

### 🐛 Bug Reports

When reporting bugs, please include:

- **Description**: Clear description of the bug
- **Steps to Reproduce**: Detailed steps to reproduce the issue
- **Expected Behavior**: What you expected to happen
- **Actual Behavior**: What actually happened
- **Environment**: OS, Node.js version, browser (if applicable)
- **Screenshots**: If applicable

### ✨ Feature Requests

When requesting features, please include:

- **Description**: Clear description of the feature
- **Use Case**: Why this feature would be useful
- **Implementation Ideas**: Any ideas on how it could be implemented
- **Alternatives**: Alternative solutions you've considered

### 🔧 Code Contributions

#### Adding New Content Blocks

1. **Create Sanity Schema**:
   ```typescript
   // src/lib/sanity/schemas/blocks/yourBlock.ts
   export default {
     name: 'yourBlock',
     title: 'Your Block',
     type: 'object',
     fields: [
       // Define fields
     ],
   };
   ```

2. **Create Astro Component**:
   ```astro
   <!-- src/components/blocks/YourBlock.astro -->
   ---
   export interface Props {
     // Define props based on schema
   }
   ---
   <!-- Component template -->
   ```

3. **Register in RichBlockRenderer**:
   ```astro
   <!-- Add to src/components/blocks/RichBlockRenderer.astro -->
   {block._type === 'yourBlock' && <YourBlock {...block} />}
   ```

4. **Add TypeScript Types**:
   ```typescript
   // src/lib/types/content.ts
   export interface YourBlock extends RichBlock {
     _type: 'yourBlock';
     // Add properties
   }
   ```

#### Adding New Landing Page Sections

Follow similar steps as content blocks but in the `sections` directory.

### 📚 Documentation

- **README Updates**: Keep README.md up to date
- **Code Comments**: Add comments for complex logic
- **Type Definitions**: Document TypeScript interfaces
- **Examples**: Provide usage examples

## 🔄 Pull Request Process

### Before Submitting

1. **Run Tests**: Ensure all tests pass
   ```bash
   npm run test:run
   ```

2. **Check Types**: Ensure TypeScript compiles
   ```bash
   npm run type-check
   ```

3. **Lint Code**: Fix any linting issues
   ```bash
   npm run lint:fix
   ```

4. **Format Code**: Ensure code is properly formatted
   ```bash
   npm run format
   ```

5. **Build Project**: Ensure project builds successfully
   ```bash
   npm run build
   ```

### Pull Request Guidelines

1. **Title**: Use a clear, descriptive title
2. **Description**: Provide detailed description of changes
3. **Testing**: Describe how you tested your changes
4. **Screenshots**: Include screenshots for UI changes
5. **Breaking Changes**: Clearly mark any breaking changes

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Added new tests for new functionality
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Code is commented where necessary
- [ ] Documentation updated
- [ ] No new warnings introduced
```

## 🏗️ Project Architecture

### Directory Structure

```
src/
├── components/          # Reusable components
│   ├── blocks/         # Rich content blocks
│   ├── sections/       # Landing page sections
│   └── ui/            # Base UI components
├── layouts/            # Page layouts
├── pages/              # Astro pages and routing
├── lib/                # Utilities and configurations
│   ├── sanity/        # Sanity schemas and queries
│   ├── types/         # TypeScript definitions
│   └── utils/         # Helper functions
└── styles/             # Global styles and themes
```

### Key Concepts

1. **Component-Based**: Everything is a reusable component
2. **Type Safety**: Full TypeScript integration
3. **Performance**: Optimized for speed and SEO
4. **Accessibility**: WCAG compliant design
5. **Maintainability**: Clean, documented code

## 🎨 Design System

### Colors

The project uses CSS custom properties for theming:

```css
:root {
  --color-primary: 59 130 246;      /* blue-500 */
  --color-secondary: 107 114 128;   /* gray-500 */
  --color-accent: 139 92 246;       /* violet-500 */
}
```

### Typography

- **Headings**: Use semantic HTML headings (h1-h6)
- **Body Text**: Use appropriate text sizes and line heights
- **Code**: Use monospace fonts for code blocks

### Spacing

Follow the Tailwind CSS spacing scale:
- `xs`: 0.25rem (4px)
- `sm`: 0.5rem (8px)
- `md`: 1rem (16px)
- `lg`: 1.5rem (24px)
- `xl`: 2rem (32px)

## 🚀 Release Process

### Versioning

We follow [Semantic Versioning](https://semver.org/):
- **MAJOR**: Breaking changes
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (backward compatible)

### Release Checklist

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Create release notes
4. Tag the release
5. Deploy to production

## 📞 Getting Help

- **GitHub Issues**: For bug reports and feature requests
- **GitHub Discussions**: For questions and general discussion
- **Documentation**: Check the project wiki
- **Code Review**: Ask for help in pull requests

## 🙏 Recognition

Contributors will be recognized in:
- `CONTRIBUTORS.md` file
- Release notes
- Project documentation

Thank you for contributing to SaaS Blog CMS! 🎉