# Bimlendu Bajpayee - Portfolio Website

## Overview
A modern, professional, high-converting personal portfolio website built with React, Tailwind CSS, and Framer Motion (Motion).

## Features Implemented

### ✅ Design & Aesthetics
- **Dark mode by default** with elegant blue/teal accents (#00D4FF)
- **Premium UX designer aesthetic** inspired by Linear and Framer
- **Smooth animations** and micro-interactions throughout
- **Inter font family** for professional typography
- **Fully responsive** - mobile-first approach
- **WCAG 2.2 AA accessible** design principles

### ✅ Navigation (Sticky Header)
- Responsive sticky navigation with glassmorphism effect
- Logo with "BB" monogram
- Desktop: Full menu with all sections
- Mobile: Hamburger menu with smooth dropdown
- "Download Resume" CTA button
- Social links (LinkedIn, Behance)

### ✅ Hero Section (Full Viewport)
- Animated background with geometric particles
- Gradient orbs for visual interest
- Large, bold headline with gradient text animation
- HFI CUA™ certification badge
- Dual CTAs: "View My Work" & "Download Resume"
- Trust bar showing current and past employers
- Scroll indicator animation

### ✅ About Section
- Professional bio highlighting 15+ years experience
- Stats grid (Years Experience, Projects, Clients, Certifications)
- Emphasis on Design Systems, Accessibility, and major clients
- Gradient accents and smooth reveal animations

### ✅ Featured Work Section (8 Projects)
Projects with placeholder images ready to be replaced:
1. **NEAR Wallet** - Crypto wallet redesign
2. **Machine19** - Luxury fashion e-commerce
3. **Post Office UK** - Digital transformation
4. **APEX FAC UK** - Financial services platform
5. **Travel Booking App** - Mobile travel experience
6. **Flight Booking with Loyalty** - Airline booking system
7. **OpenX** - Enterprise advertising software
8. **GoFursan** - Social commerce platform

Each project card includes:
- High-quality placeholder image
- Hover overlay with "View Details" CTA
- Tags (Figma, Design System, Responsive, etc.)
- Modal view with full project details
- Link to Behance portfolio

### ✅ Skills Section
Organized by category:
- **Design Tools**: Figma, Adobe XD, Balsamiq, Photoshop, Illustrator
- **UX Process**: Wireframing, Prototyping, Design Systems, Design Thinking, User Research, Usability Testing, Information Architecture, Accessibility (WCAG)
- **Development**: HTML/CSS, SASS, JavaScript
- **Other**: Agile, Scrum, Google Analytics, Confluence, Jira

### ✅ Experience Timeline (Vertical)
Chronological work history with alternating layout:
- **Coforge Ltd** (Dec 2021 - Present) - Senior UX Designer
  - APEX FAC UK (Mar 2023 - Present)
  - Post Office UK (Dec 2021 - Feb 2023)
- **Job World India** (Apr 2021 - Dec 2021) - UX Designer
- **Freelance** (Mar 2020 - Apr 2021) - UX Designer
- **TI Infotech** (Mar 2011 - Feb 2020) - Design Manager
- **Collapsible "Earlier Career"** section with 3 previous roles

### ✅ Certifications Section
Three major certifications displayed as cards:
1. **Certified Usability Analyst (CUA™)** - Human Factors International (Dec 2025)
2. **MIT's Approach to Design Thinking** - MIT (2017)
3. **Human-Centered Design** - IDEO + Acumen (2017)

### ✅ Contact Section
Split layout with:
- **Left side**: Contact information cards
  - Email: bimal.sb@gmail.com
  - Phone: +91-9717463399
  - Location: Noida, Delhi, India
  - Social links (LinkedIn, Behance, Twitter)
- **Right side**: Functional contact form
  - Name, Email, Message fields
  - Gradient submit button
  - Success state animation

### ✅ Footer
- Logo and name
- Social links
- Copyright notice: "© 2026 Bimlendu Shekhar Bajpayee"
- "Made with ❤️ and Figma" tagline

### ✅ Mobile Features
- **Floating "Let's Talk" button** (appears on scroll, mobile only)
- Fully responsive design across all breakpoints
- Touch-optimized interactions

### ✅ Technical Features
- **SEO Optimization**: Meta tags, Open Graph, Twitter Cards
- **Smooth scroll behavior** throughout
- **Performance optimized** with lazy loading animations
- **Accessibility features**: ARIA labels, keyboard navigation
- **Motion/Framer Motion**: Professional animations and transitions

## File Structure
```
/src/app/
  ├── App.tsx (Main app with SEO setup)
  └── components/
      ├── Navigation.tsx
      ├── HeroSection.tsx
      ├── AboutSection.tsx
      ├── WorkSection.tsx
      ├── SkillsSection.tsx
      ├── ExperienceSection.tsx
      ├── CertificationsSection.tsx
      ├── ContactSection.tsx
      ├── Footer.tsx
      └── FloatingTalkButton.tsx

/src/styles/
  ├── fonts.css (Inter font import)
  ├── index.css (Main CSS imports)
  ├── tailwind.css
  └── theme.css (Dark theme with cyan accents)
```

## Next Steps / Customization Guide

### 1. Replace Placeholder Images
All project images are currently from Unsplash. Replace them with actual project screenshots:
- Export high-quality images from Behance or Figma
- Recommended size: 1080x810px (4:3 aspect ratio)
- Update the `image` property in the `projects` array in `/src/app/components/WorkSection.tsx`

### 2. Add Resume PDF
- Add your resume PDF to the project
- Update all resume download links (in Navigation, Hero, and other components)
- Replace `href="#"` with actual PDF path

### 3. Update Project Details
- Edit `/src/app/components/WorkSection.tsx`
- Add more detailed case study information
- Consider adding multiple images per project in the modal view

### 4. Connect Contact Form
The contact form is currently client-side only. To make it functional:
- Integrate with email service (e.g., EmailJS, SendGrid, or Formspree)
- Or add backend API endpoint
- Update the `handleSubmit` function in `/src/app/components/ContactSection.tsx`

### 5. Add Analytics
- Add Google Analytics or similar tracking
- Add event tracking for button clicks, form submissions
- Monitor portfolio performance

### 6. Optimize Performance
- Add image optimization (WebP format, lazy loading)
- Consider adding a loading state/skeleton screens
- Implement code splitting if needed

### 7. Deploy
- Build the project: `npm run build`
- Deploy to Vercel, Netlify, or similar platform
- Configure custom domain if desired

## Color Palette
- **Primary Accent**: #00D4FF (cyan)
- **Secondary Accent**: #0088FF (blue)
- **Background**: #0a0a0a (near black)
- **Text**: White (#ffffff) / Gray variations
- **Borders**: White with 5-10% opacity

## Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, large sizes with gradient text effects
- **Body**: Regular weight, excellent readability

## Accessibility Features
- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast ratios
- Focus states on all interactive elements
- Screen reader friendly

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Created for**: Bimlendu Shekhar Bajpayee
**Design Style**: Modern, Minimalist, Premium UX Designer Portfolio
**Tech Stack**: React + Tailwind CSS + Motion (Framer Motion)
