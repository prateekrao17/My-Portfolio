# 🗺️ PORTFOLIO VISUAL GUIDE & ARCHITECTURE

## Website Flow Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    USER VISITS PORTFOLIO                     │
│                  http://localhost:3000                       │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
        ┌────────────────────────────────────┐
        │   Navigation Bar (STICKY)          │
        │  - Logo                            │
        │  - Menu Links                      │
        │  - Resume Button                   │
        │  - Mobile Hamburger Menu           │
        └────────────┬───────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │          HERO SECTION                          │
        │  - Headline                                    │
        │  - Subheading                                  │
        │  - 4 Stat Cards (animated)                     │
        │  - CTA Buttons                                 │
        │  - Social Links                                │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │          ABOUT SECTION                         │
        │  - Philosophy Statement                        │
        │  - Current Role                                │
        │  - Focus Areas                                 │
        │  - 4 Key Achievements                          │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │       PROJECTS SECTION (2-Column Grid)         │
        │  ┌──────────────┐  ┌──────────────┐            │
        │  │  Project 1   │  │  Project 2   │            │
        │  │  - Gullak    │  │  - AI Coach  │            │
        │  └──────────────┘  └──────────────┘            │
        │  ┌──────────────┐  ┌──────────────┐            │
        │  │  Project 3   │  │  Project 4   │            │
        │  │  - Wealth-T  │  │  - Lead Score│            │
        │  └──────────────┘  └──────────────┘            │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │      EXPERIENCE SECTION (Timeline)             │
        │  • Junior Product Associate (2025)             │
        │    └─ Highlights                               │
        │    └─ Skills                                   │
        │  • Product Intern (2025)                       │
        │    └─ Highlights                               │
        │    └─ Skills                                   │
        │  • Analyst Intern (2024-2025)                  │
        │    └─ Highlights                               │
        │    └─ Skills                                   │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │       SKILLS SECTION (3-Column)                │
        │  ┌──────────────┐ ┌──────────────┐ ┌────────┐  │
        │  │Product Skills│ │Analytics     │ │ Tools  │  │
        │  ├──────────────┤ ├──────────────┤ ├────────┤  │
        │  │• PRD Writing │ │• SQL         │ │•Figma  │  │
        │  │• Roadmapping │ │• Python      │ │•Jira   │  │
        │  │• User Research         │ │• Power BI  │ │•Notion │  │
        │  │• A/B Testing │ │• Analytics   │ │•GitHub │  │
        │  │+ 6 more      │ │+ 6 more      │ │+ 6 more│  │
        │  └──────────────┘ └──────────────┘ └────────┘  │
        │                                                  │
        │  ┌─────────────────────────────────────────┐   │
        │  │   Product Process (Discover → Iterate)  │   │
        │  └─────────────────────────────────────────┘   │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │    CERTIFICATIONS SECTION (2-Column)           │
        │  ┌─────────────────┐  ┌──────────────────┐     │
        │  │ IBM Data        │  │ IBM Product Mgmt │     │
        │  │ Analyst (2024)  │  │ (In Progress)    │     │
        │  │ - SQL, Python   │  │ - Strategy, GTM  │     │
        │  │ - Badge Link    │  │ - Badge Link     │     │
        │  └─────────────────┘  └──────────────────┘     │
        │  ┌─────────────────┐  ┌──────────────────┐     │
        │  │ LinkedIn PM     │  │ Intro to AI      │     │
        │  │ Course (2025)   │  │ (Nov 2025)       │     │
        │  │ - Roadmapping   │  │ - Fundamentals   │     │
        │  │ - LinkedIn Link │  │ - Badge Link     │     │
        │  └─────────────────┘  └──────────────────┘     │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │       CONTACT SECTION                          │
        │  ┌──────────────┐ ┌──────────────┐ ┌────────┐ │
        │  │   Email      │ │  LinkedIn    │ │ GitHub │ │
        │  │  (Icon Card) │ │ (Icon Card)  │ │(Card)  │ │
        │  └──────────────┘ └──────────────┘ └────────┘ │
        │                                                 │
        │  Quick Links Section                           │
        │  - HackerRank, CodeChef, Credly, Resume       │
        │                                                 │
        │  Big CTA Button: "Send me an email"            │
        └────────────┬────────────────────────────────────┘
                     │
        ┌────────────▼───────────────────────────────────┐
        │           FOOTER                               │
        │  - Navigation Links                            │
        │  - Social Links                                │
        │  - Copyright & Last Updated                    │
        └─────────────────────────────────────────────────┘
```

---

## Component Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      App (page.tsx)                     │
│         Combines All Components Into One Page           │
└────────────┬──────────────────────────────────────────┘
             │
     ┌───────┴────────┬─────────────┬───────────┬─────────┐
     │                │             │           │         │
     ▼                ▼             ▼           ▼         ▼
┌─────────────┐ ┌──────────┐ ┌──────────┐ ┌─────────┐ ┌─────────────┐
│Navigation.  │ │Hero.tsx  │ │About.tsx │ │Projects.│ │Experience. │
│tsx          │ │          │ │          │ │tsx      │ │tsx         │
├─────────────┤ ├──────────┤ ├──────────┤ ├─────────┤ ├─────────────┤
│ - Logo      │ │ - Headline     │ - Philo  │ - Grid  │ │ - Timeline  │
│ - Links     │ │ - Stats (4)    │ - Role   │ - Cards │ │ - Timeline  │
│ - Buttons   │ │ - CTAs         │ - Focus  │ - Links │ │   Items     │
│ - Mobile    │ │ - Social Links │ - Card   │ - Tags  │ │ - Scrolls  │
└─────────────┘ └──────────┘ └──────────┘ └─────────┘ └─────────────┘
     │                │             │           │         │
     └────────────────┴─────────────┴───────────┴─────────┘
                      │
          Uses Data From: personal.ts
                      │
     ┌────────────────┴──────────────────┬──────────────┐
     │                                   │              │
     ▼                                   ▼              ▼
┌─────────────────┐              ┌──────────────┐ ┌──────────┐
│ personal.ts     │              │projects.ts   │ │experience│
├─────────────────┤              ├──────────────┤ ├──────────┤
│ - name          │              │ - Project 1  │ │ - Role 1 │
│ - email         │              │ - Project 2  │ │ - Role 2 │
│ - links         │              │ - Project 3  │ │ - Role 3 │
│ - hero stats    │              │ - Project 4  │ │ + Skills │
└─────────────────┘              └──────────────┘ └──────────┘
```

---

## Data Flow Diagram

```
┌──────────────────────────────────┐
│      src/data/ (4 files)         │
├──────────────────────────────────┤
│ 1. personal.ts                   │
│    ├─ personalInfo               │
│    ├─ heroStats                  │
│    └─ aboutText                  │
│                                  │
│ 2. projects.ts                   │
│    └─ projects[] (4 items)       │
│                                  │
│ 3. experience.ts                 │
│    ├─ experienceTimeline[]       │
│    └─ skillsData                 │
│                                  │
│ 4. credentials.ts                │
│    ├─ certifications[]           │
│    ├─ frameworks[]               │
│    └─ productProcess[]           │
└──────────────┬────────────────────┘
               │
     ┌─────────┴──────────┬─────────────┬────────────┐
     │                    │             │            │
     ▼                    ▼             ▼            ▼
┌──────────────┐ ┌─────────────┐ ┌─────────────┐ ┌──────────────┐
│Hero.tsx      │ │Projects.tsx │ │Experience. │ │Certifications│
│              │ │             │ │tsx         │ │.tsx          │
│Uses:         │ │Uses:        │ │Uses:       │ │Uses:         │
│personal.ts   │ │projects.ts  │ │experience. │ │credentials.  │
│              │ │             │ │ts          │ │ts            │
└──────────────┘ └─────────────┘ └─────────────┘ └──────────────┘
```

---

## Styling & Theme System

```
┌─────────────────────────────────────────────────────┐
│     src/app/globals.css (Theme Definition)          │
├─────────────────────────────────────────────────────┤
│ :root                                               │
│ ├─ Colors (CSS Variables)                          │
│ │  ├─ --primary-light: #6B9AC4                     │
│ │  ├─ --primary-dark: #4A7BA7                      │
│ │  ├─ --accent: #2C5F8D                            │
│ │  ├─ --gray-light: #E8EEF2                        │
│ │  └─ --gray-dark: #2D3748                         │
│ │                                                   │
│ ├─ Typography                                       │
│ │  ├─ --font-headline: Plus Jakarta Sans           │
│ │  ├─ --font-body: Inter                           │
│ │  └─ --font-mono: JetBrains Mono                  │
│ │                                                   │
│ └─ Responsive Breakpoints (Tailwind)               │
│    ├─ sm: 640px (mobile)                           │
│    ├─ md: 768px (tablet)                           │
│    ├─ lg: 1024px (desktop)                         │
│    └─ xl: 1280px (wide)                            │
└─────────────────────────────────────────────────────┘
         │
         ├─ Applied to All Components
         ├─ Updated via Tailwind Classes
         └─ Customizable via CSS Variables
```

---

## Page Layout Structure

```
┌─────────────────────────────────────────────────────┐
│                 Layout.tsx (Head)                   │
│  - Meta Tags                                        │
│  - Google Fonts                                     │
│  - Favicon                                          │
└──────────────────────┬────────────────────────────┘
                       │
┌──────────────────────▼────────────────────────────┐
│         page.tsx (Main Content)                   │
│                                                    │
│   <main className="w-full">                       │
│     <Navigation />      ← Fixed at top            │
│     <Hero />            ← Above fold              │
│     <About />           ← Scroll section          │
│     <Projects />        ← Scroll section          │
│     <Experience />      ← Scroll section          │
│     <Skills />          ← Scroll section          │
│     <Certifications />  ← Scroll section          │
│     <Contact />         ← Scroll section          │
│     <Footer />          ← Bottom of page          │
│   </main>                                         │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## Animation System

```
Components with Animations:
├─ Hero.tsx
│  ├─ Fade-in headline
│  ├─ Stat counters
│  ├─ Scroll indicator pulse
│  └─ Button hover effects
│
├─ Projects.tsx
│  ├─ Card stagger animations
│  ├─ Card hover lift
│  └─ Scroll-triggered reveals
│
├─ Experience.tsx
│  ├─ Timeline item slides
│  ├─ Fade-in on scroll
│  └─ Timeline dot animation
│
├─ Skills.tsx
│  ├─ Skill badge pop-in
│  ├─ Category section slides
│  └─ Hover effects
│
├─ Certifications.tsx
│  ├─ Card fade-in
│  ├─ Scroll-triggered reveals
│  └─ Icon animations
│
├─ Contact.tsx
│  ├─ Contact card slides
│  ├─ Gradient background
│  └─ CTA button hover
│
└─ Navigation.tsx
   ├─ Scroll detection
   ├─ Background transition
   └─ Mobile menu slide
```

---

## Mobile Responsive Breakpoints

```
Mobile (< 640px)
├─ Single column layout
├─ Hamburger menu
├─ Stacked cards
├─ Touch-friendly buttons
└─ Optimized spacing

Tablet (640px - 1024px)
├─ 2-column grids
├─ Visible menu
├─ Larger text
└─ Medium spacing

Desktop (1024px+)
├─ Full layouts
├─ 3-column grids
├─ All features visible
└─ Maximum spacing

Ultra-Wide (1400px+)
├─ Centered max-width
├─ Full feature set
└─ Professional spacing
```

---

## Development Workflow

```
START
  │
  ▼
npm run dev (Development Server)
  │
  ├─ Edit src/data files
  │ └─ Changes live-reload
  │
  ├─ Edit components
  │ └─ Changes live-reload
  │
  ├─ Edit styles
  │ └─ Changes live-reload
  │
  ▼
npm run build (Production)
  │
  ├─ Optimizes code
  ├─ Minifies CSS/JS
  ├─ Code splitting
  └─ Static generation
  │
  ▼
npm run start (Preview Production)
  │
  ├─ Test live version
  ├─ Check performance
  └─ Verify functionality
  │
  ▼
git push (GitHub)
  │
  ▼
vercel (Deploy)
  │
  ▼
✅ Live on Internet!
```

---

## Feature Implementation Map

```
┌─────────────────────────────────────────┐
│          Feature Location Mapping       │
├─────────────────────────────────────────┤
│                                         │
│ Animations                              │
│ ├─ Scroll Detection    → Experience.tsx│
│ ├─ Counter Animation   → Hero.tsx       │
│ ├─ Card Stagger        → Projects.tsx   │
│ ├─ Fade-in             → All Components │
│ └─ Hover Effects       → All Components │
│                                         │
│ Navigation                              │
│ ├─ Menu Links         → Navigation.tsx  │
│ ├─ Mobile Menu        → Navigation.tsx  │
│ ├─ Scroll Detection   → Navigation.tsx  │
│ └─ Anchor Links       → All Sections   │
│                                         │
│ Responsive Design                       │
│ ├─ Tailwind Classes   → globals.css     │
│ ├─ Breakpoints        → globals.css     │
│ ├─ Hamburger Menu     → Navigation.tsx  │
│ └─ Grid Layouts       → All Sections   │
│                                         │
│ Content Management                      │
│ ├─ Personal Info      → src/data/       │
│ ├─ Projects           → src/data/       │
│ ├─ Experience         → src/data/       │
│ ├─ Skills             → src/data/       │
│ └─ Certifications     → src/data/       │
│                                         │
│ Styling                                 │
│ ├─ Colors             → globals.css     │
│ ├─ Typography         → globals.css     │
│ ├─ Tailwind           → All files       │
│ └─ Animations         → Framer Motion   │
│                                         │
└─────────────────────────────────────────┘
```

---

## Customization Points

```
Easy Changes (Edit Data Files)
├─ personal.ts
│  ├─ Name & email
│  ├─ Social links
│  └─ Hero stats
├─ projects.ts
│  ├─ Project titles
│  ├─ Project descriptions
│  └─ Project links
├─ experience.ts
│  ├─ Work history
│  ├─ Achievements
│  └─ Skills
└─ credentials.ts
   ├─ Certifications
   └─ Skills per cert

Medium Changes (Edit Components)
├─ Change colors in globals.css
├─ Update page title in layout.tsx
├─ Modify component layouts
└─ Add/remove features

Hard Changes (Add Functionality)
├─ Add new sections
├─ Create new components
├─ Add backend integration
└─ Custom animations
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────┐
│          GitHub Repository              │
│  (Your source code stored safely)       │
└──────────────┬──────────────────────────┘
               │ (git push)
               │
               ▼
        ┌──────────────┐
        │ Vercel       │
        │ (or Netlify) │
        │              │
        ├─ Builds code │
        ├─ Optimizes   │
        ├─ CDN Caches  │
        └─ Serves to   │
          World        │
               │
               ▼
        ┌──────────────┐
        │ Your Domain  │
        │ (e.g.       │
        │ prateekrao   │
        │ .com)        │
               │
               ▼
        ┌──────────────┐
        │ User Visits  │
        │ Lightning    │
        │ Fast! ⚡     │
        └──────────────┘
```

---

**For Questions**: See INDEX.md or documentation files  
**For Code Details**: See FILE_STRUCTURE.md  
**For Setup Help**: See SETUP_GUIDE.md

---

**Last Updated**: January 28, 2026  
**Portfolio Version**: 1.0.0
