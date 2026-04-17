export type UserRole = 'admin' | 'marketing_manager' | 'client';
export type PlanType = 'free' | 'pro' | 'enterprise';

export interface UserProfile {
  uid: string;
  email: string;
  name?: string;
  plan: PlanType;
  trial_status: 'active' | 'expired' | 'none';
  role: UserRole;
  created_at: string;
}

export interface Lead {
  id?: string;
  email: string;
  name?: string;
  source?: string;
  status: 'new' | 'contacted' | 'qualified' | 'closed';
  created_at: string;
}

export interface PricingPlan {
  id?: string;
  name: string;
  price: number;
  features: string[];
  cta_text?: string;
  is_popular?: boolean;
  order?: number;
}

export interface Testimonial {
  id?: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar_url?: string;
}

export interface Feature {
  id?: string;
  title: string;
  description: string;
  icon: string;
  image_url?: string;
  order?: number;
}

export interface BlogPost {
  id?: string;
  title: string;
  content: string;
  category: string;
  image?: string;
  status: 'published' | 'draft';
  created_at: string;
}

export interface SiteSettings {
  site_name: string;
  theme_color: string;
  font: string;
  logo_url?: string;
  social_links?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}
