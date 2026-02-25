import { Service, TeamMember, Testimonial, GalleryItem, BusinessInfo } from '@/types';

// Default Services Data
export const defaultServices: Service[] = [
  {
    id: '1',
    title: 'Haircut & Styling',
    description: 'Professional haircut and styling tailored to your face shape and personal style. Includes consultation, wash, and finish.',
    price: '$45',
    duration: '45 min',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
    active: true,
  },
  {
    id: '2',
    title: 'Hair Coloring',
    description: 'Full color, highlights, balayage, and ombre services using premium hair color products for vibrant, long-lasting results.',
    price: '$120',
    duration: '2-3 hours',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop',
    active: true,
  },
  {
    id: '3',
    title: 'Manicure & Pedicure',
    description: 'Luxurious nail care treatment including shaping, cuticle care, massage, and polish of your choice.',
    price: '$55',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=300&fit=crop',
    active: true,
  },
  {
    id: '4',
    title: 'Facial Treatment',
    description: 'Rejuvenating facial treatment customized to your skin type. Includes cleansing, exfoliation, massage, and mask.',
    price: '$85',
    duration: '75 min',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop',
    active: true,
  },
  {
    id: '5',
    title: 'Bridal Makeup',
    description: 'Complete bridal makeup service including trial session, day-of makeup, and touch-up kit for your special day.',
    price: '$250',
    duration: '2 hours',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
    active: true,
  },
  {
    id: '6',
    title: 'Massage Therapy',
    description: 'Relaxing full-body massage using essential oils and professional techniques to relieve stress and tension.',
    price: '$95',
    duration: '60 min',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
    active: true,
  },
];

// Default Team Members Data
export const defaultTeam: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Master Stylist & Owner',
    bio: 'With over 15 years of experience, Sarah brings her passion for beauty and fashion to every client. She specializes in color corrections and precision cuts.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
    },
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Senior Colorist',
    bio: 'Michael is a master colorist known for creating stunning balayage and ombre looks. His attention to detail is unmatched.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
    },
  },
  {
    id: '3',
    name: 'Emily Davis',
    role: 'Nail Artist',
    bio: 'Emily specializes in nail art and gel extensions. Her creative designs have earned her a loyal following of clients.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
    },
  },
  {
    id: '4',
    name: 'Jessica Martinez',
    role: 'Esthetician',
    bio: 'Jessica is a certified esthetician who focuses on skin health and rejuvenation. She customizes treatments for each client.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    social: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
    },
  },
];

// Default Testimonials Data
export const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Amanda Thompson',
    text: 'Absolutely love this salon! Sarah did an amazing job with my hair color. It\'s exactly what I envisioned. The atmosphere is so relaxing and the staff is incredibly friendly.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop',
  },
  {
    id: '2',
    name: 'Robert Wilson',
    text: 'Best salon experience I\'ve ever had. Michael transformed my hair with beautiful highlights. He really listens to what you want and delivers beyond expectations.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
  },
  {
    id: '3',
    name: 'Jennifer Lee',
    text: 'The bridal makeup was perfect! Jessica made me feel so beautiful on my wedding day. She truly understood the look I wanted and executed it flawlessly.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
  },
];

// Default Gallery Data
export const defaultGallery: GalleryItem[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop',
    alt: 'Hair styling',
    caption: 'Beautiful hair styling',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop',
    alt: 'Hair coloring',
    caption: 'Vibrant hair colors',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop',
    alt: 'Nail art',
    caption: 'Creative nail designs',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop',
    alt: 'Facial treatment',
    caption: 'Rejuvenating facials',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop',
    alt: 'Bridal makeup',
    caption: 'Bridal beauty',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop',
    alt: 'Massage therapy',
    caption: 'Relaxing massage',
  },
];

// Default Business Info
export const defaultBusinessInfo: BusinessInfo = {
  name: 'Luxe Beauty Salon',
  tagline: 'Where Beauty Meets Elegance',
  description: 'Welcome to Luxe Beauty Salon, where we believe everyone deserves to feel beautiful. Our team of expert stylists and beauty professionals is dedicated to providing you with an exceptional salon experience.',
  address: '123 Beauty Lane, New York, NY 10001',
  phone: '(555) 123-4567',
  email: 'info@luxebeautysalon.com',
  hours: {
    monday: '9:00 AM - 7:00 PM',
    tuesday: '9:00 AM - 7:00 PM',
    wednesday: '9:00 AM - 7:00 PM',
    thursday: '9:00 AM - 8:00 PM',
    friday: '9:00 AM - 8:00 PM',
    saturday: '9:00 AM - 6:00 PM',
    sunday: 'Closed',
  },
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
  },
  mapLocation: {
    lat: 40.7128,
    lng: -74.006,
    address: '123 Beauty Lane, New York, NY 10001',
  },
};

// Admin credentials (in production, use proper authentication)
export const defaultAdmin = {
  username: 'admin',
  password: 'salon123',
};

// Service options for contact form
export const serviceOptions = [
  { value: '', label: 'Select a service' },
  { value: 'haircut', label: 'Haircut & Styling' },
  { value: 'coloring', label: 'Hair Coloring' },
  { value: 'manicure', label: 'Manicure & Pedicure' },
  { value: 'facial', label: 'Facial Treatment' },
  { value: 'bridal', label: 'Bridal Makeup' },
  { value: 'massage', label: 'Massage Therapy' },
  { value: 'other', label: 'Other' },
];
