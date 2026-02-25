# Salon Website Specification Document

## Project Overview

**Project Name:** Salon Website Standard  
**Project Type:** Multi-page Business Website with Admin Panel  
**Core Functionality:** A professional, responsive website for small business salons featuring company profile, contact capabilities, and an admin panel for content management  
**Target Users:** Salon owners and their customers

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| Framer Motion | Scroll animations |
| CSS Modules | Styling |
| EmailJS | Contact form email integration |
| React Hook Form | Form handling |
| Local Storage | Admin panel data persistence |

---

## UI/UX Specification

### Design Philosophy
- **Inspiration:** Framer-style clean aesthetics with Marcelo Design X scroll animations
- **Approach:** Minimalist, modern, elegant - perfect for beauty/wellness industry
- **Feel:** Sophisticated, welcoming, professional

### Color Palette
```css
:root {
  /* Primary - Deep burgundy/wine for elegance */
  --color-primary: #8B4557;
  --color-primary-light: #A65D70;
  --color-primary-dark: #6B3544;
  
  /* Secondary - Soft cream for warmth */
  --color-secondary: #F5F0E8;
  --color-secondary-light: #FFFDF8;
  --color-secondary-dark: #E8E0D4;
  
  /* Accent - Gold for luxury touch */
  --color-accent: #C9A962;
  --color-accent-light: #D4BC7D;
  --color-accent-dark: #B8964F;
  
  /* Neutrals */
  --color-text: #2D2D2D;
  --color-text-muted: #6B6B6B;
  --color-background: #FFFFFF;
  --color-surface: #FAFAFA;
  
  /* Functional */
  --color-success: #4CAF50;
  --color-error: #E53935;
  --color-warning: #FF9800;
}
```

### Typography
```css
:root {
  /* Headings - Elegant serif */
  --font-heading: 'Playfair Display', Georgia, serif;
  
  /* Body - Clean sans-serif */
  --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  
  /* Sizes */
  --text-xs: 0.75rem;    /* 12px */
  --text-sm: 0.875rem;   /* 14px */
  --text-base: 1rem;     /* 16px */
  --text-lg: 1.125rem;   /* 18px */
  --text-xl: 1.25rem;    /* 20px */
  --text-2xl: 1.5rem;    /* 24px */
  --text-3xl: 1.875rem;  /* 30px */
  --text-4xl: 2.25rem;   /* 36px */
  --text-5xl: 3rem;      /* 48px */
  --text-6xl: 3.75rem;   /* 60px */
}
```

### Spacing System
```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
}
```

### Responsive Breakpoints
```css
/* Mobile first */
--breakpoint-sm: 640px;   /* Small tablets */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Laptops */
--breakpoint-xl: 1280px;  /* Desktops */
--breakpoint-2xl: 1536px; /* Large screens */
```

### Animation Specifications

#### Scroll Animations (Framer Motion)
```typescript
// Fade up animation for sections
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

// Stagger children animation
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

// Scale in animation for cards
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 }
  }
};

// Slide in from side
const slideIn = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};
```

#### Micro-interactions
- Button hover: scale(1.02) with 0.2s ease
- Link hover: underline animation
- Card hover: subtle shadow elevation
- Input focus: border color transition

---

## Page Specifications

### 1. Home Page (`/`)

#### Hero Section
- Full viewport height
- Background: High-quality salon interior image with overlay
- Headline with staggered letter animation
- Subheadline
- CTA button with hover animation
- Scroll indicator at bottom

#### Services Preview Section
- Section title with fade-in animation
- 3-column grid (responsive)
- Service cards with:
  - Icon/Image
  - Title
  - Brief description
  - Price starting from
  - Hover animation
- "View All Services" link

#### About Preview Section
- Split layout: Image left, content right
- Animated text reveal
- Company tagline
- Brief history/description
- Statistics (years, clients, awards) with count-up animation

#### Gallery Preview Section
- Masonry-style grid
- Lightbox on click
- "View Full Gallery" link

#### Testimonials Section
- Carousel with auto-play
- Client photo, name, testimonial text
- Star rating
- Navigation dots

#### CTA Section
- Full-width with accent background
- Compelling headline
- Book appointment button

#### Footer
- 4-column layout:
  - Logo and brief description
  - Quick links
  - Services list
  - Contact info and social links
- Copyright bar

### 2. About Page (`/about`)

#### Hero Section
- Half-height hero
- Background image with overlay
- Page title with animation

#### Story Section
- Company history timeline
- Founder story
- Milestones with scroll animations

#### Values Section
- Core values grid (3 columns)
- Icon + title + description
- Animated on scroll

#### Team Section
- Team member cards
- Photo, name, role, bio
- Social links
- Staggered animation

#### Media Section
- Video embed (YouTube/Vimeo)
- Image gallery grid

### 3. Contact Page (`/contact`)

#### Hero Section
- Half-height hero
- Page title

#### Contact Form Section
- Fields:
  - Name (required)
  - Email (required, validated)
  - Phone (optional)
  - Service interest (dropdown)
  - Message (required, textarea)
- Submit button with loading state
- Success/error toast messages
- EmailJS integration

#### Contact Information Section
- Address with icon
- Phone number(s)
- Email
- Business hours

#### Map Section
- Google Maps embed
- Custom styled map (optional)
- Address marker

#### Social Media Section
- Icon links to:
  - Facebook
  - Instagram
  - Twitter/X
  - TikTok (optional)
- Hover animations

---

## Admin Panel Specification

### Access
- Route: `/admin`
- Simple authentication (password protected)
- Session stored in localStorage

### Dashboard
- Welcome message
- Quick stats cards:
  - Total messages received
  - Active services count
  - Gallery items count
- Recent messages preview

### Content Management

#### Services Management
- List all services
- Add new service
- Edit existing service
- Delete service
- Fields: title, description, price, duration, image, active status

#### Gallery Management
- Upload images
- Add captions
- Reorder images
- Delete images

#### About Page Content
- Edit company story
- Manage team members
- Update statistics

#### Contact Settings
- Business information
- Operating hours
- Social media links
- Google Maps location

### Messages
- View all contact form submissions
- Mark as read/unread
- Delete messages
- Export functionality (optional)

### Settings
- Change admin password
- SEO settings (meta title, description)
- Theme customization (primary color, etc.)

---

## Component Library

### Core Components
1. **Button** - Primary, secondary, outline, ghost variants
2. **Input** - Text, email, textarea, select
3. **Card** - Generic card with hover states
4. **Container** - Max-width wrapper
5. **Section** - Full-width section with padding
6. **Grid** - Responsive grid system
7. **Modal** - Overlay dialog
8. **Toast** - Notification messages
9. **Loader** - Loading spinners
10. **Image** - Optimized image component
11. **Icon** - Icon wrapper
12. **Navbar** - Navigation header
13. **Footer** - Site footer
14. **Hero** - Hero section wrapper

### Animation Components
1. **FadeIn** - Fade in on scroll
2. **SlideIn** - Slide from direction
3. **ScaleIn** - Scale in animation
4. **Stagger** - Stagger children animation
5. **Parallax** - Parallax scroll effect
6. **ScrollReveal** - Trigger on viewport enter

---

## SEO Specification

### Meta Tags
- Title template: `[Page Title] | [Site Name]`
- Description: Custom per page
- Keywords: Business-specific

### Open Graph
- og:title
- og:description
- og:image
- og:url
- og:type: website

### Technical SEO
- XML sitemap (auto-generated)
- robots.txt
- Canonical URLs
- Structured data (LocalBusiness schema)
- Proper heading hierarchy
- Alt text for images
- Fast loading (Next.js Image optimization)

---

## File Structure

```
salon-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Home
│   │   ├── about/
│   │   │   └── page.tsx          # About
│   │   ├── contact/
│   │   │   └── page.tsx          # Contact
│   │   ├── admin/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx          # Dashboard
│   │   │   ├── services/
│   │   │   │   └── page.tsx
│   │   │   ├── gallery/
│   │   │   │   └── page.tsx
│   │   │   ├── messages/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   └── api/
│   │       └── sitemap.ts
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── Toast.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Container.tsx
│   │   │   └── Section.tsx
│   │   ├── sections/
│   │   │   ├── home/
│   │   │   │   ├── Hero.tsx
│   │   │   │   ├── Services.tsx
│   │   │   │   ├── About.tsx
│   │   │   │   ├── Gallery.tsx
│   │   │   │   ├── Testimonials.tsx
│   │   │   │   └── CTA.tsx
│   │   │   ├── about/
│   │   │   │   ├── Story.tsx
│   │   │   │   ├── Values.tsx
│   │   │   │   └── Team.tsx
│   │   │   └── contact/
│   │   │       ├── Form.tsx
│   │   │       ├── Info.tsx
│   │   │       └── Map.tsx
│   │   └── animations/
│   │       ├── FadeIn.tsx
│   │       ├── SlideIn.tsx
│   │       ├── ScrollReveal.tsx
│   │       └── Stagger.tsx
│   ├── hooks/
│   │   ├── useScrollAnimation.ts
│   │   ├── useForm.ts
│   │   └── useLocalStorage.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── constants.ts
│   │   └── emailjs.ts
│   ├── data/
│   │   ├── services.ts
│   │   ├── team.ts
│   │   ├── testimonials.ts
│   │   └── gallery.ts
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   └── types/
│       └── index.ts
├── public/
│   ├── images/
│   ├── videos/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

---

## Acceptance Criteria

### Functional Requirements
- [ ] Website loads without errors
- [ ] All three pages (Home, About, Contact) are accessible
- [ ] Navigation works correctly between pages
- [ ] Contact form submits and shows success message
- [ ] EmailJS integration sends emails correctly
- [ ] Google Maps displays correctly
- [ ] Social media links open in new tabs
- [ ] Admin panel is accessible and password protected
- [ ] Admin can manage services, gallery, and messages
- [ ] Data persists in localStorage

### Visual Requirements
- [ ] Design matches the specified color palette
- [ ] Typography is consistent throughout
- [ ] Framer Motion animations work smoothly
- [ ] Responsive design works on mobile, tablet, desktop
- [ ] Clean, modern aesthetic as specified
- [ ] Images are optimized and load quickly
- [ ] No layout shifts during loading

### SEO Requirements
- [ ] Meta tags are properly set
- [ ] Open Graph tags are present
- [ ] Sitemap is accessible
- [ ] robots.txt is present
- [ ] Images have alt text
- [ ] Semantic HTML is used

### Performance Requirements
- [ ] Page load time under 3 seconds
- [ ] Images are optimized (Next.js Image)
- [ ] No console errors
- [ ] Smooth animations (60fps)

---

## Placeholder Content Strategy

Since the user will provide branding details later:

1. **Images:** Use Unsplash/Pexels high-quality placeholders
2. **Colors:** Use the specified palette (can be customized later)
3. **Text:** Professional salon-focused placeholder text
4. **Videos:** YouTube embed placeholders
5. **Map:** Default location (can be changed in settings)

The admin panel allows full content customization without code changes.
/salon-website