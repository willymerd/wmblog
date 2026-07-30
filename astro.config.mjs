// Loading environment variables from .env files
// https://docs.astro.build/en/guides/configuring-astro/#environment-variables
import { loadEnv } from "vite";
const {
  PUBLIC_SANITY_STUDIO_PROJECT_ID,
  PUBLIC_SANITY_STUDIO_DATASET,
  PUBLIC_SANITY_PROJECT_ID,
  PUBLIC_SANITY_DATASET,
} = loadEnv(process.env.NODE_ENV || "development", process.cwd(), "");
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Different environments use different variables
const projectId = PUBLIC_SANITY_STUDIO_PROJECT_ID || PUBLIC_SANITY_PROJECT_ID || 'demo-project';
const dataset = PUBLIC_SANITY_STUDIO_DATASET || PUBLIC_SANITY_DATASET || 'production';

import sanity from "@sanity/astro";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Static site generation for optimal performance
  output: "static",
  
  // Site configuration
  site: "https://your-domain.com", // Update with your actual domain
  
  // Build configuration
  build: {
    // Inline stylesheets smaller than this limit (in bytes)
    inlineStylesheets: "auto",
    // Assets directory name
    assets: "_astro",
    // Split JS bundles for better caching
    split: true,
  },
  
  // Image optimization
  image: {
    // Enable image optimization
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
    // Image formats to generate
    formats: ["avif", "webp"],
    // Quality settings
    quality: {
      avif: 80,
      webp: 80,
      jpeg: 80,
      png: 80,
    },
  },
  
  // Prefetch configuration
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },
  
  // Security headers
  security: {
    checkOrigin: true,
  },
  
  // Experimental features (commented out - check Astro docs for current experiments)
  // experimental: {
  //   contentCollectionCache: true,
  // },
  
  integrations: [
    // Only add Sanity integration if we have a real project ID
    ...(projectId && projectId !== 'demo-project' ? [
      sanity({
        projectId,
        dataset,
        useCdn: true, // Use CDN in production for better performance
        apiVersion: "2024-12-08",
        studioBasePath: "/studio", // Optional: embed Sanity Studio
      })
    ] : []),
    react(), // Required for Sanity Studio
  ],
  
  vite: {
    plugins: [tailwindcss()],
    
    // Build optimizations
    build: {
      // Rollup options for better bundling
      rollupOptions: {
        output: {
          // Manual chunk splitting for better caching
          manualChunks: {
            // Vendor chunks
            'vendor-react': ['react', 'react-dom'],
            'vendor-sanity': ['@sanity/client', '@sanity/image-url'],
            'vendor-chart': ['chart.js'],
            'vendor-utils': ['groq'],
          },
        },
      },
      // CSS code splitting
      cssCodeSplit: true,
      // Minification
      minify: 'esbuild',
      // Source maps for production debugging
      sourcemap: false,
      // Target modern browsers for smaller bundles
      target: 'es2022',
    },
    
    // Dependency optimization
    optimizeDeps: {
      include: [
        "chart.js",
        "react",
        "react-dom",
        "@sanity/client",
        "@sanity/image-url",
        "groq",
      ],
      exclude: [
        "@astrojs/react/server.js",
      ],
    },
    
    // CSS preprocessing
    css: {
      // PostCSS plugins are handled by Tailwind
      transformer: 'postcss',
    },
    
    // Server configuration for development
    server: {
      // Enable HTTPS in development if needed
      // https: true,
      host: true, // Listen on all addresses
      port: 4321,
    },
    
    // Preview configuration
    preview: {
      host: true,
      port: 4322,
    },
  },
  
  // Markdown configuration
  markdown: {
    // Syntax highlighting
    shikiConfig: {
      theme: 'github-dark',
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
    // Enable GitHub-flavored markdown
    gfm: true,
  },
  
  // Redirects for better SEO
  redirects: {
    // Example redirects
    '/old-blog': '/blog',
    '/posts': '/blog',
  },
});
