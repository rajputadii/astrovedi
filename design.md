# AstroVedi Website Design Document

## Overview

AstroVedi will be a single-page application (SPA) built with HTML, CSS, and JavaScript. It will feature a modern, mystical design aesthetic with smooth scrolling navigation between sections. The site will be fully responsive and optimized for performance across all devices.

## Architecture

### Technology Stack
- **HTML5**: Semantic markup for content structure
- **CSS3**: Styling with custom properties (CSS variables), Flexbox, and Grid
- **Vanilla JavaScript**: Lightweight interactivity for navigation and form handling
- **No external dependencies**: Self-contained solution for simplicity and performance

### Page Structure
Single-page layout with the following sections:
1. Hero/Header with navigation
2. About section
3. Services section
4. Contact section
5. Footer

## Components and Interfaces

### 1. Navigation Component
**Purpose**: Provide smooth navigation between sections

**Structure**:
- Fixed/sticky header with logo and navigation links
- Hamburger menu for mobile devices
- Active state indication for current section

**Behavior**:
- Smooth scroll to sections on link click
- Highlight active section based on scroll position
- Toggle mobile menu on hamburger click

### 2. Hero Section
**Purpose**: Create an impactful first impression

**Elements**:
- Large hero image or gradient background with celestial theme
- AstroVedi brand name and logo
- Tagline or brief value proposition
- Call-to-action button (scroll to services or contact)

### 3. About Section
**Purpose**: Build trust and credibility

**Elements**:
- Professional photo of the astrologer
- Biography text (2-3 paragraphs)
- Qualifications and certifications
- Years of experience
- Specializations

**Layout**: Two-column layout (image left, text right) on desktop, stacked on mobile

### 4. Services Section
**Purpose**: Showcase offerings clearly

**Elements**:
- Section heading
- Service cards (3-6 services)
- Each card contains:
  - Service icon or image
  - Service name
  - Description (2-3 sentences)
  - Price (if applicable)
  - Duration (if applicable)

**Layout**: CSS Grid with responsive columns (3 columns desktop, 2 tablet, 1 mobile)

### 5. Contact Section
**Purpose**: Enable visitor inquiries

**Elements**:
- Contact form with fields:
  - Name (required)
  - Email (required)
  - Message (required)
  - Submit button
- Alternative contact information:
  - Email address
  - Social media icons/links
- Success/error message display area

**Form Handling**:
- Client-side validation
- Form submission simulation (since no backend)
- Success message display after submission

### 6. Footer
**Purpose**: Provide additional information and links

**Elements**:
- Copyright notice
- Social media links
- Quick navigation links
- Optional: Privacy policy, Terms of service links

## Data Models

### Service Object
```javascript
{
  id: string,
  name: string,
  description: string,
  price: string (optional),
  duration: string (optional),
  icon: string (CSS class or emoji)
}
```

### Contact Form Data
```javascript
{
  name: string,
  email: string,
  message: string,
  timestamp: Date
}
```

## Design System

### Color Palette
- **Primary**: Deep purple/indigo (#4A148C or similar) - mystical, spiritual
- **Secondary**: Gold/amber (#FFA000) - celestial, premium
- **Background**: Dark navy or deep space gradient (#0A0E27 to #1A1F3A)
- **Text**: White/light gray (#FFFFFF, #E0E0E0)
- **Accent**: Teal/cyan (#00BCD4) - cosmic, ethereal

### Typography
- **Headings**: Serif font (e.g., Playfair Display, Cinzel) for elegance
- **Body**: Sans-serif font (e.g., Roboto, Open Sans) for readability
- **Font sizes**: Responsive using clamp() or media queries

### Spacing
- Consistent spacing scale: 8px base unit (8, 16, 24, 32, 48, 64, 96)
- Section padding: 64-96px vertical on desktop, 32-48px on mobile

### Visual Elements
- Subtle star/constellation patterns in backgrounds
- Gradient overlays for depth
- Card shadows for elevation
- Smooth transitions and hover effects
- Celestial icons (moon phases, zodiac symbols, stars)

## Responsive Breakpoints
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px and above

## Error Handling

### Form Validation
- Display inline error messages for invalid fields
- Prevent submission if required fields are empty
- Validate email format using regex
- Show clear error states with red borders and text

### Graceful Degradation
- Ensure content is accessible even if JavaScript fails
- Use semantic HTML for screen readers
- Provide fallback styles for older browsers

## Testing Strategy

### Functionality Testing
- Test navigation smooth scrolling on all browsers
- Verify mobile menu toggle functionality
- Test form validation for all field combinations
- Verify form submission success message display

### Responsive Testing
- Test layout at all breakpoints (320px, 768px, 1024px, 1440px)
- Verify images scale appropriately
- Check text readability at all sizes
- Test navigation usability on touch devices

### Cross-Browser Testing
- Test on Chrome, Firefox, Safari, Edge
- Verify CSS Grid and Flexbox support
- Check smooth scroll behavior
- Validate form functionality

### Accessibility Testing
- Verify keyboard navigation works for all interactive elements
- Check color contrast ratios meet WCAG AA standards
- Test with screen reader (basic semantic HTML validation)
- Ensure focus states are visible

### Performance Testing
- Optimize images for web (compress, use appropriate formats)
- Minimize CSS and JavaScript
- Verify page load time under 3 seconds
- Check mobile performance with throttling
