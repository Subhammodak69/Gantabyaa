import { ApiEnvelope } from './types';
import { request } from './client';

export interface HomePageSection {
  id: string;
  enabled: boolean;
  order: number;
  schedule?: {
    start?: string | null;
    end?: string | null;
  } | null;
  devices: {
    desktop: boolean;
    mobile: boolean;
  };
  type:
    | 'hero'
    | 'category_tabs'
    | 'featured_packages'
    | 'destination_grid'
    | 'package_grid'
    | 'cta'
    | 'testimonials'
    | 'feature_grid'
    | 'image_text'
    | 'rich_text';
  props: Record<string, any>;
}

export interface HomePageConfig {
  version: 1;
  theme: Record<string, any>;
  seo: Record<string, any>;
  heroImages: Record<string, any>;
  sections: HomePageSection[];
}

export async function fetchHomePageConfig(): Promise<HomePageConfig> {
  const response = await request<ApiEnvelope<HomePageConfig>>(
    '/api/v1/public/home-page',
    { headers: { 'Cache-Control': 'no-cache' } }
  );
  if (!response.success || !response.data || response.data.version !== 1 || !Array.isArray(response.data.sections)) {
    throw new Error('The server returned an invalid home page configuration');
  }
  return response.data;
}
