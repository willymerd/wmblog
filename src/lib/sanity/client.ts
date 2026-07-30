import { createClient } from '@sanity/client';
import type { ClientConfig } from '@sanity/client';

// Environment variables with fallbacks for development
const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'demo-project';
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.PUBLIC_SANITY_API_VERSION || '2024-12-08';

// Sanity client configuration
const config: ClientConfig = {
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Disable CDN in development for fresh data
  perspective: import.meta.env.DEV ? 'raw' : 'published', // Show all in dev, only published in prod
  stega: {
    enabled: false, // Disable stega encoding for better performance
  },
};

// Create and export the Sanity client
export const sanityClient = createClient(config);

// Export configuration for debugging
export const sanityConfig = config;

// Helper function to check if Sanity is properly configured
export function isSanityConfigured(): boolean {
  return projectId !== 'demo-project' && projectId !== undefined;
}

// Helper function to get project info
export function getProjectInfo() {
  return {
    projectId,
    dataset,
    apiVersion,
    useCdn: config.useCdn,
    isConfigured: isSanityConfigured(),
  };
}