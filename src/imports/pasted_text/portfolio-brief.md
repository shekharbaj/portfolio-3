# Bimlendu Shekhar Bajpayee — Personal Portfolio Website Brief

> Senior UX & Product Designer | HFI CUA™ Certified | 15+ Years Experience | Noida, India

---

## 🎨 Overall Style & Feel

- **Theme:** Deep black background (`#0A0A0A` / `#111111`) with rich gold accents (`#C9A84C` / `#F0C040`) and warm champagne highlights (`#E8D5A3`)
- **Color Palette:**
  - Background: `#0A0A0A` (primary) · `#111111` (cards/sections)
  - Gold Accent: `#C9A84C` (primary gold) · `#F0C040` (highlight gold) · `#E8D5A3` (soft champagne)
  - Text: `#FFFFFF` (headings) · `#CCCCCC` (body) · `#888888` (muted)
  - Borders/Dividers: `#2A2A2A` with subtle gold `1px` lines for section breaks
- **Aesthetic:** Luxury editorial — think high-end fashion house meets premium product studio. Gold on black = authority + craftsmanship
- **Typography:** DM Serif Display or Playfair Display (headings) + DM Sans or Outfit (body) — elegant serif/sans contrast
- **Gradients:** Subtle gold shimmer gradients on CTAs and section headings (`linear-gradient(135deg, #C9A84C, #F0C040)`)
- **Animations:** Smooth scroll animations, golden glow hover effects, micro-interactions with warm gold underlines
- **Accessibility:** WCAG 2.2 AA compliant (reflects his HFI CUA™ certification)
- **Tech Stack:** React.js (Vite) + Tailwind CSS + Framer Motion + React Router v7
- **Deployment:** Vercel (free tier, custom domain ready)
- **Performance:** Optimized for fast loading, proper SEO meta tags via `react-helmet-async`, Open Graph images
- **Responsive:** Mobile-first, fully responsive

---

## 🖼️ Logo — Animated BSB Monogram

- **Asset:** `Untitled_design.png` — gold 3D interlocked B·S·B monogram on black
- **Placement:** Top-left of sticky navbar; also used as favicon and Open Graph image
- **Animation sequence on page load:**
  1. Logo fades in from 0 → 100% opacity over `600ms`
  2. Gold shimmer sweep left-to-right (`background: linear-gradient` animated across the logo) over `1200ms`
  3. Subtle scale pulse: `scale(1.0) → scale(1.03) → scale(1.0)` over `800ms` ease-in-out
  4. On hover: gold glow intensifies (`filter: drop-shadow(0 0 12px #C9A84C)`) + slight rotation `rotate(3deg)`
- **Navbar scroll behaviour:** Logo reduces to 70% size when user scrolls past 80px

```css
/* Logo animation keyframes */
@keyframes logoShimmer {
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
}
@keyframes logoPulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.03); }
}
.logo-img {
  animation: logoPulse 3s ease-in-out infinite;
  transition: filter 0.3s ease, transform 0.3s ease;
}
.logo-img:hover {
  filter: drop-shadow(0 0 14px #F0C040);
  transform: rotate(3deg) scale(1.05);
}
```

---

## 📄 Page Structure (Separate Routes)

The site uses **React Router v7** for client-side routing. Each nav link is a distinct page/component.

| Route | Page | Content |
|-------|------|---------|
| `/` | **Home** | Hero section + brief intro + featured 3 projects teaser + CTA |
| `/about` | **About** | Bio · Skills · Experience Timeline · Certifications (all merged here) |
| `/work` | **Work** | Full projects grid — all 11 Behance projects with case study modals |
| `/contact` | **Contact** | Contact form + direct details + map embed (optional) |

### `/` — Home Page
- Hero (two-column: text left, photo right)
- Trust bar
- 3 featured project cards (teaser) → "See All Work" links to `/work`
- Short skills/tools strip (icon row, no labels)
- Mini about blurb → "Learn More About Me" links to `/about`

### `/about` — About Page *(merged: Skills + Experience + Certifications)*
Sections on this single page, navigable via in-page anchor links:
1. **Bio** — full about text
2. **Skills** — design tools, UX skills, dev, other (two-column grid)
3. **Experience Timeline** — vertical reverse-chronological timeline
4. **Certifications** — card grid with logos
5. Gold divider lines between each sub-section

### `/work` — Work Page
- Full 11-project responsive grid (3 cols desktop / 2 cols tablet / 1 col mobile)
- Filter tabs: `All · Web · Mobile · Travel · Fintech · Enterprise`
- Each card → click opens **full-screen modal** with:
  - Hero image
  - Project overview, role, tools used
  - Process images (replace with Behance screenshots)
  - Behance link button: "View Full Case Study →"
- NDA projects (Post Office UK, APEX FAC UK): show card with "NDA — Details Available on Request" overlay

### `/contact` — Contact Page
- Large headline: *"Let's Create Something Exceptional"*
- Contact form (Name / Email / Message / Send)
- Right side: direct contact details + social links
- Floating gold "Let's Talk" button (mobile only, fixed bottom-right)

---

| Element | Detail |
|--------|--------|
| **Logo** | Animated **BSB gold monogram** (from `Untitled_design.png`) — subtle shimmer/pulse animation on load; links to Home |
| **Nav Links** | Home · About · Work · Contact *(4 links only — see Page Structure below)* |
| **Mobile** | Hamburger menu |
| **CTA Button** | "Download Resume" (links to PDF) |
| **Icons** | [LinkedIn](https://www.linkedin.com/in/bimlendushekharbajpayee) · [Behance](https://www.behance.net/shekharb) |

> ℹ️ **Merged Nav:** Work · Skills · Experience · Certifications are all sub-sections inside the **About** page, not separate top-level nav items.

---

## 🦸 Hero Section (Full Viewport)

### Layout — Two-Column Split
```
[ LEFT COLUMN — 55% ]         [ RIGHT COLUMN — 45% ]
  Big Headline                   Photo of Bimlendu
  Subheadline                    (styled like reference Image 2:
  Tagline                         rounded card frame, floating
  CTA Buttons                     UI badges overlaid on photo)
  Trust Bar
```

- **Background:** Deep black with subtle radial gold gradient at top-center + faint geometric grid
- **Big Headline:** `Senior UX & Product Designer`
- **Subheadline:** `HFI CUA™ Certified | 15+ Years Crafting Human-Centered Digital Experiences`
- **Tagline:** *"Turning complex business problems into intuitive, scalable, and accessible digital products for UK & Indian clients."*

### Photo Treatment (Right Side — Reference: Image 2)
- Profile photo in a **rounded rectangle card** with a dark border + gold glow (`box-shadow: 0 0 40px rgba(201,168,76,0.25)`)
- **Floating UI badge — top right:** `🟡 Coforge · Senior UX Designer` (dark pill, gold dot)
- **Floating UI badge — top left:** `👋 Namaste · Human-Centered Designer` (dark pill)
- **Floating UI badge — bottom left:** `🟢 Open to Opportunities · Available for projects` (dark pill, green dot)
- Subtle entrance animation: photo slides in from right on page load (Framer Motion)

> 📸 **Replace** `/public/images/bimlendu-hero.jpg` with actual photo. Crop to portrait 3:4 ratio, center face.

### Buttons
| Button | Action |
|--------|--------|
| **Primary** | "View My Work" → `/work` page |
| **Secondary** | "Download Resume" → PDF link |

### Trust Bar
> Currently at **Coforge** | Ex-Design Manager at **TI Infotech** | **Post Office UK** • **APEX FAC UK**

---

## 👤 About Section

> "Senior UX & Product Designer with 15+ years of experience designing intuitive, scalable, and user-centered digital products across web, mobile, and tablet platforms. Currently working at Coforge Ltd, I specialize in translating complex business requirements into simple, elegant user experiences using Design Thinking and Human-Centered Design principles. Passionate about Design Systems, Accessibility (WCAG/W3C), and delivering measurable impact for clients like Post Office UK and APEX FAC UK."

---

## 💼 Featured Work / Projects

> 📌 **Source:** All projects referenced from [behance.net/shekharb](https://www.behance.net/shekharb) — replace thumbnails with actual Behance cover images or Figma embeds.

Responsive grid of project cards. Each card includes:
- **Thumbnail** pulled from Behance cover image (gold-tinted hover overlay)
- **Project title** in gold accent color
- **1-line description**
- **Tags** (Figma, Design System, Responsive, Accessibility, etc.)
- **"View Case Study"** button → opens modal or links directly to Behance project

### Full Project List (from Behance)

| # | Project | Behance Link | Views | Tags |
|---|---------|-------------|-------|------|
| 1 | **NEAR Wallet** | [View on Behance](https://www.behance.net/gallery/156542891/NEAR-Wallet) | 56 | Blockchain, Web3, UX Design, Figma |
| 2 | **Machine19** | [View on Behance](https://www.behance.net/gallery/152482415/Machine19) | 57 | Enterprise UX, Dashboard, Figma |
| 3 | **OpenX** | [View on Behance](https://www.behance.net/gallery/156304749/OpenX) | 15 | AdTech, Platform UX, Responsive |
| 4 | **Post Office UK** | *(Private / NDA — use placeholder)* | — | UX Architecture, Accessibility, WCAG |
| 5 | **APEX FAC UK** | *(Private / NDA — use placeholder)* | — | Financial UX, Design System |
| 6 | **Travel Booking Mobile App** | [View on Behance](https://www.behance.net/gallery/109221181/Travel-Booking-Mobile-App) | 59 | Mobile UX, iOS/Android, Figma |
| 7 | **GoFursan** | [View on Behance](https://www.behance.net/gallery/106382099/GoFursan) | 38 | Airline UX, Arabic RTL, Responsive |
| 8 | **Flight Booking with Loyalty Program** | [View on Behance](https://www.behance.net/gallery/72518597/Flight-Booking-with-Loyalty-Program) | 49 | Travel, Loyalty, UX Flow |
| 9 | **Book Your Hotel with Borderless Currency** | [View on Behance](https://www.behance.net/gallery/72618423/Book-your-hotel-with-borderless-currency) | 48 | Fintech, Travel, UX |
| 10 | **Travel Agent** | [View on Behance](https://www.behance.net/gallery/62296615/Travel-Agent) | 66 | B2B UX, Travel Platform |
| 11 | **TI Travel App** | [View on Behance](https://www.behance.net/gallery/55024083/TI-Travel-App) | 30 | Mobile App, Travel UX |

> 🖼️ **Thumbnail sources:** Use Behance CDN cover images or export Figma frames as 1440×1126 JPG/PNG at 2x for retina. Apply a subtle dark-gold gradient overlay on hover (`rgba(201,168,76,0.15)`).

---

## 🛠️ Skills Section

Two-column layout with icons + labels.

### Design Tools
- Figma
- Adobe XD
- Balsamiq
- Photoshop
- Illustrator

### Core UX Skills
- Wireframing
- Prototyping
- Design Systems
- Design Thinking
- User Research
- Information Architecture
- Responsive Web Design
- Usability Testing
- Storytelling

### Development
- HTML
- CSS / SASS
- JavaScript

### Other
- Agile
- Google Analytics
- Confluence
- Accessibility (WCAG)

---

## 🕐 Experience Timeline

Vertical timeline, reverse chronological.

### Current & Recent

#### 🏢 Coforge Ltd — UX Designer / Senior UX & Product Designer
**Dec 2021 – Present**

- **APEX FAC, UK** *(Mar 2023 – Present)*
- **Post Office, UK** *(Dec 2021 – Feb 2023)*

#### 🏢 Job World India Pvt. Ltd — UX Designer
**Apr 2021 – Dec 2021**

#### 🖥️ Freelance UX Designer
**Mar 2020 – Apr 2021**
- NEAR Wallet + multiple projects

#### 🏢 TI Infotech Pvt. Ltd — Design Manager
**Mar 2011 – Feb 2020**

---

### 📁 Earlier Career *(Collapsible)*

| Company | Role | Period |
|---------|------|--------|
| Brain Technosys | UX/Design Role | — |
| Aditya Technologies | UX/Design Role | — |
| Activa Softech | UX/Design Role | — |

---

## 🏅 Certifications Section

Card-based layout with logos.

| Certification | Issuer | Year |
|--------------|--------|------|
| **Certified Usability Analyst (CUA™)** | Human Factors International | Dec 2025 |
| **MIT's Approach to Design Thinking** | MIT | 2017 |
| **Human-Centered Design** | IDEO + Acumen | 2017 |

---

## 📬 Contact / Footer

### Contact Form Fields
- Name
- Email
- Message

### Direct Details

| Contact | Info |
|---------|------|
| 📞 Phone | +91-9717463399 |
| 📧 Email | bimal.sb@gmail.com |
| 📍 Location | Noida, Delhi, India |

### Social Links
- **LinkedIn:** [linkedin.com/in/bimlendushekharbajpayee](https://www.linkedin.com/in/bimlendushekharbajpayee)
- **Behance:** [behance.net/shekharb](https://www.behance.net/shekharb)
- **Twitter:** [@shekharbaj](https://twitter.com/shekharbaj)

### Footer Text
> © 2026 Bimlendu Shekhar Bajpayee – All Rights Reserved
> Made with ❤️ and Figma

---

## ✨ Additional Features

- [ ] Animated **BSB gold monogram** logo with shimmer + hover glow (`Untitled_design.png`)
- [ ] **Separate pages** for Home `/` · About `/about` · Work `/work` · Contact `/contact`
- [ ] **About page merges** Skills + Experience + Certifications (no separate nav items)
- [ ] **Hero photo** — right-column layout with floating UI badges (reference Image 2 style)
- [ ] **LinkedIn** linked: [linkedin.com/in/bimlendushekharbajpayee](https://www.linkedin.com/in/bimlendushekharbajpayee)
- [ ] Floating **"Let's Talk"** button on mobile (fixed, gold, bottom-right)
- [ ] SEO meta tags + Open Graph image (use BSB logo on black)
- [ ] WCAG 2.2 AA accessibility compliance
- [ ] Fast loading / performance optimized
- [ ] Smooth scroll & micro-interactions
- [ ] Full-screen case study modal for each project on `/work`
- [ ] Project filter tabs on `/work` page
- [ ] NDA overlay for Post Office UK & APEX FAC UK cards
- [ ] Collapsible "Earlier Career" section in experience timeline
- [ ] Hamburger menu on mobile with gold accent

---

## 🎨 Design Tokens (Gold × Black Theme)

```css
:root {
  /* Backgrounds */
  --bg-primary:     #0A0A0A;
  --bg-secondary:   #111111;
  --bg-card:        #161616;

  /* Gold Palette */
  --gold-primary:   #C9A84C;
  --gold-highlight: #F0C040;
  --gold-soft:      #E8D5A3;
  --gold-muted:     #7A6230;

  /* Text */
  --text-primary:   #FFFFFF;
  --text-secondary: #CCCCCC;
  --text-muted:     #888888;

  /* Borders */
  --border-dark:    #2A2A2A;
  --border-gold:    rgba(201, 168, 76, 0.3);

  /* Gradients */
  --gradient-gold:  linear-gradient(135deg, #C9A84C, #F0C040);
  --gradient-hero:  radial-gradient(ellipse at top, #1A1500 0%, #0A0A0A 70%);
  --glow-gold:      0 0 30px rgba(201, 168, 76, 0.2);
}
```

---

## ⚙️ Project Setup & Dependencies

### Scaffold Command
```bash
npm create vite@latest bimlendu-portfolio -- --template react
cd bimlendu-portfolio
npm install
```

### Required Packages
```bash
# Core
npm install react-router-dom framer-motion

# Styling
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# SEO
npm install react-helmet-async

# Icons
npm install react-icons

# Contact form (no backend needed)
npm install @emailjs/browser

# Optional: smooth scroll
npm install react-scroll
```

### Folder Structure
```
bimlendu-portfolio/
├── public/
│   ├── favicon.ico              ← BSB monogram logo
│   ├── images/
│   │   ├── logo-bsb.png         ← Untitled_design.png (renamed)
│   │   ├── bimlendu-hero.jpg    ← Your profile photo
│   │   └── projects/            ← Behance cover images
│   └── resume.pdf               ← Your resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Logo.jsx             ← Animated BSB logo component
│   │   ├── HeroPhoto.jsx        ← Photo with floating badges
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Timeline.jsx
│   │   ├── SkillsGrid.jsx
│   │   ├── CertCard.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx             ← /
│   │   ├── About.jsx            ← /about
│   │   ├── Work.jsx             ← /work
│   │   └── Contact.jsx          ← /contact
│   ├── data/
│   │   ├── projects.js          ← All 11 project objects
│   │   ├── experience.js        ← Timeline data
│   │   └── skills.js            ← Skills list
│   ├── styles/
│   │   └── globals.css          ← CSS variables (gold tokens)
│   ├── App.jsx                  ← Router setup
│   └── main.jsx
├── tailwind.config.js
├── vite.config.js
└── package.json
```

### Tailwind Config (Gold Theme Extension)
```js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          primary:   '#C9A84C',
          highlight: '#F0C040',
          soft:      '#E8D5A3',
          muted:     '#7A6230',
        },
        dark: {
          primary:   '#0A0A0A',
          secondary: '#111111',
          card:      '#161616',
          border:    '#2A2A2A',
        },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
    },
  },
}
```

### Deployment (Vercel)
```bash
npm install -g vercel
vercel
# Follow prompts → auto-detects Vite → deploys in ~30 seconds
# Add custom domain in Vercel dashboard
```

---

- **Behance Portfolio:** [behance.net/shekharb](https://www.behance.net/shekharb)
- **Twitter:** [@shekharbaj](https://twitter.com/shekharbaj)
- **Certification:** [Human Factors International – CUA](https://www.humanfactors.com/certifications/cua.asp)
- **Design Inspiration:** Luxury black/gold UI — Rolls-Royce, Montblanc, high-end editorial portfolios

---

*Last updated: April 2026*