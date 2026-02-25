// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  active: boolean;
}

// Team Member Types
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    facebook?: string;
    instagram?: string;
  };
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  image: string;
}

// Gallery Item Types
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

// Contact Message Types
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  createdAt: string;
  read: boolean;
}

// Business Info Types
export interface BusinessInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    [key: string]: string;
  };
  social: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  mapLocation: {
    lat: number;
    lng: number;
    address: string;
  };
}

// SEO Types
export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
}

// Admin User Types
export interface AdminUser {
  username: string;
  password: string;
}

// Form Types
export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

// Animation Variants
export interface AnimationVariant {
  hidden: {
    opacity: number;
    y?: number;
    x?: number;
    scale?: number;
  };
  visible: {
    opacity: number;
    y?: number;
    x?: number;
    scale?: number;
    transition?: {
      duration?: number;
      ease?: string;
      staggerChildren?: number;
    };
  };
}
