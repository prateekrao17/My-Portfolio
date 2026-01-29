# Visual Layout Guide

## Page Scroll Map (2.5 total scrolls)

```
┌─────────────────────────────────────┐
│   HERO SECTION                      │  ← Scroll 0
│   "Product Manager | AI & Finance"  │
│   [View Work ↓] [Resume →]          │
│   ↓ Scroll indicator                │
├─────────────────────────────────────┤
│   IMPACT STATS                      │  ← Scroll 0.5
│   ┌──┬──┬──┬──┐                     │
│   │50%│25%│1.5x│30%│               │
│   └──┴──┴──┴──┘                     │
├─────────────────────────────────────┤
│   WORK SHOWCASE - BIG SECTION       │  ← Scroll 1.0
│   🤖 AI Products (2 cards)          │
│   ⚙️  Workflow (2 cards)            │
│   📊 Data & Growth (5 cards)        │
│   💰 Finance & Strategy (4 cards)   │
│   🎓 [+] Academic Projects         │
├─────────────────────────────────────┤
│   HOW I BUILD PRODUCTS              │  ← Scroll 2.0
│   ┌─────┬─────┬─────┐              │
│   │⚖️   │🧠   │📈   │              │
│   │Prior│Frame│Growth              │
│   └─────┴─────┴─────┘              │
│   ┌─────┬─────┬─────┐              │
│   │💡   │📋   │💻   │              │
│   │Domain│Skills│Data              │
│   └─────┴─────┴─────┘              │
├─────────────────────────────────────┤
│   PROFESSIONAL JOURNEY              │  ← Scroll 2.3
│   [+] Junior PM @ Uolo (expanded)   │
│   [+] PM Intern @ Uolo              │
│   [+] Analyst @ Gopaisa             │
├─────────────────────────────────────┤
│   EDUCATION                         │  ← Scroll 2.4
│   [MBA] [B.Sc]                     │
│   [IBM] [IBM] [IBM] [LinkedIn]     │
├─────────────────────────────────────┤
│   CONTACT                           │  ← Scroll 2.5 (end)
│   Let's Build Something Together    │
│   [📧] [💼] [💻] [💬] [📄]         │
│   [🏅] [🎓] [📚]                   │
│   Built with ❤️ by Prateek © 2026  │
└─────────────────────────────────────┘
```

---

## Component Hierarchy

```
layout.tsx
├── page.tsx
    ├── Hero
    │   └── Profile + Tagline + CTAs
    ├── Stats
    │   └── 4 Compact Stat Cards
    ├── WorkShowcase
    │   ├── AI Products (2)
    │   ├── Workflow Optimization (2)
    │   ├── Data & Growth (5)
    │   ├── Finance & Strategy (4)
    │   ├── Academic [Collapsible] (4)
    │   └── ProjectModal [When clicked]
    ├── Methods
    │   ├── Prioritization ⚖️
    │   ├── Frameworks 🧠
    │   ├── Growth Strategy 📈
    │   ├── Domain Expertise 💡
    │   ├── Product Skills 📋
    │   ├── Data & Tech 💻
    │   └── Why Finance + Tech Callout
    ├── Experience
    │   ├── Card 1 (Junior PM)
    │   │   └── [Expand] → Full details
    │   ├── Card 2 (PM Intern)
    │   │   └── [Expand] → Full details
    │   └── Card 3 (Analyst)
    │       └── [Expand] → Full details
    ├── Education
    │   ├── MBA Card
    │   ├── B.Sc Card
    │   └── Certifications Grid (4)
    └── Contact
        ├── Heading
        ├── 5 Main Links (Email, LinkedIn, GitHub, WhatsApp, Resume)
        ├── 3 Profile Links (Credly, Coursera, Portfolio)
        ├── Location
        └── Copyright
```

---

## Card Design System

### Project Card (Compact, Min 140px height)
```
┌─────────────────┐
│      🤖        │ ← Icon (32px)
│  Ascend AI     │ ← Title (14px, semi-bold)
│ Assignment...  │ ← Subtitle (12px, light)
│ [LLM] [NLP]   │ ← Tags (11px)
└─────────────────┘
Hover: Border→blue, Shadow, TranslateY(-2px)
Click: Show modal with full details
```

### Experience Card (Compact, Collapsed)
```
┌──────────────────────────────────────┐
│ [Logo] Junior PM Associate           │
│        Uolo                          │
│        Sept 2025 - Present           │
│        [AI Product] [Cross-func]     │
│                           [+] Expand │
└──────────────────────────────────────┘
Click [Expand]: Shows full achievements, skills, location
```

### Experience Card (Expanded)
```
┌──────────────────────────────────────┐
│ [Logo] Junior PM Associate           │
│        Uolo • Sept 2025 - Present    │
│        Gurugram, India               │
│                                      │
│ KEY ACHIEVEMENTS:                    │
│ • Built AI-powered learning...       │
│ • Reduced manual processes by 50%    │
│ • Led Tekie platform lifecycle       │
│ • Increased engagement by 25%        │
│                                      │
│ SKILLS:                              │
│ [AI Product] [PRD] [Cross-func]     │
│                                      │
│                       [−] Collapse   │
└──────────────────────────────────────┘
```

### Method Card (280px × 240px)
```
┌──────────────────────┐
│ ⚖️ Prioritization    │ ← Icon + Title
│                      │
│ • MoSCoW             │ ← Method name
│   Must/Should/...    │    Description (small)
│                      │
│ • RICE               │
│   Reach × Impact...  │
│                      │
│ • ICE Score          │
│   Impact × Conf...   │
│                      │
│ [+ see more]         │
└──────────────────────┘
Hover: Border→blue, Subtle lift
```

---

## Typography Hierarchy

```
H1 (Hero Name "Prateek Rao")        32px  Bold   Dark
H2 (Section Headers)                 24px  Bold   Dark
H3 (Subsection Headers)              20px  Semi   Dark
H4 (Card Titles)                     16px  Semi   Dark
Body (Regular text)                  14px  Regular Light
Small (Captions, tags)               12px  Regular Light
Tiny (Labels)                        11px  Regular Muted
```

---

## Color Usage

```
Royal-600 (#2563eb) - Primary:
  • Links, hover states
  • Button backgrounds
  • Section headers emphasis
  • Border highlights

Royal-900 (#1e3a8a) - Dark:
  • Primary text headings
  • Hover button states
  • Footer background (Contact)

Silver-100 (#f1f5f9) - Light BG:
  • Tag backgrounds
  • Section backgrounds
  • Card light hover states

Silver-200/400 - Borders:
  • Card borders
  • Dividers
  • Subtle separators

Text-Dark (#0f172a) - Primary text:
  • All body copy
  • Card headers

Text-Light (#64748b) - Secondary:
  • Descriptions
  • Metadata
  • Tertiary information

Text-Muted (#94a3b8) - Least important:
  • Dates, durations
  • Hidden details
  • Footer text
```

---

## Responsive Breakpoints

### Mobile (< 640px)
- Single column layouts
- 2-column grid for stats/cards
- Touch-friendly tap targets (48px min)
- Hamburger menu if needed
- Full-width cards

### Tablet (640px - 1024px)
- 2 or 3 column grids
- Larger touch targets
- Optimized spacing
- Readable text sizes

### Desktop (> 1024px)
- 3-4 column grids
- Hover effects enabled
- Full layouts
- Optimal reading width

---

## Interaction Patterns

### 1. Card Hover (All Cards)
```
Default:  Border: Silver-200, Shadow: none
Hover:    Border: Royal-600, Shadow: light, TranslateY: -2px
Transition: 0.2s ease
```

### 2. Experience Card Click
```
Click: Expand card → Show additional details
Click Again (or [-] button): Collapse back
Animation: Smooth expand with fade-in
```

### 3. Project Card Click
```
Click: Open full modal overlay
Modal: Centered, max-width 800px, semi-transparent background
Features: 
  - Full title, tags, role, tech, impact
  - External link button
  - Close (×) button
Transition: Fade in with slight scale
```

### 4. Academic Projects Toggle
```
Collapsed: "🎓 [+] Academic & Learning Projects"
Click: Grid expands to show 4 cards below
Animation: Smooth expand
Chevron: Rotates 180° when expanded
```

---

## Modal Design (Project Details)

```
┌─────────────────────────────────────────────┐
│  [×] Close                                  │
│                                             │
│  🤖 Ascend AI                              │ ← Icon + Title
│     Assignment Auto-Grader                 │ ← Subtitle
│                                             │
│  Overview                                   │ ← Section header
│  LLM-based system for grading with         │
│  personalized feedback                     │
│                                             │
│  My Role                                    │
│  Co-developed product, feature definition  │
│                                             │
│  Technology                                 │
│  LLMs, NLP, Real-time feedback systems     │
│                                             │
│  Impact                                     │
│  Automated grading, personalized paths     │
│                                             │
│  [LLM] [NLP] [AI]                          │ ← Tags
│                                             │
│  [View Project →]                          │ ← CTA
│                                             │
└─────────────────────────────────────────────┘
```

---

## Animation Details

### Entrance Animations (Framer Motion)
- Fade In + Slide Up: 0.6s ease
- Staggered children: 0.1-0.2s between
- Delay on section load: 0.2-0.3s

### Hover Animations
- Card lift: translateY(-2px), 0.2s ease
- Button scale: 1.05x on hover
- Icon rotate: Academic chevron rotates 180°

### Scroll Animations
- Hero chevron bobs up/down: 2s infinite
- Intersection observer triggers section animations

---

## Spacing System

```
Base Unit: 4px

Padding:
  Small (xs):   8px  (tags, small cards)
  Regular (sm): 12px (card padding)
  Medium (md):  16px (section padding)
  Large (lg):   24px (large spacing)

Margins:
  Between sections: 48px (12 units)
  Between cards: 16px (4 units)
  Between rows: 24px (6 units)

Gap (Grid):
  Tight: 8px
  Regular: 16px
  Loose: 24px
```

---

## Accessibility Features

- ✅ Semantic HTML (section, header, nav, button, a)
- ✅ Proper heading hierarchy (h1 > h2 > h3)
- ✅ Color contrast > 4.5:1 for text
- ✅ Focus visible states for keyboard navigation
- ✅ Alt text on all images (none currently, placeholder emoji used)
- ✅ Reduced motion support (@media prefers-reduced-motion)
- ✅ Sufficient click/tap targets (48px minimum)
- ✅ Form labels properly associated

---

## Performance Optimizations

- Lazy loading for images (via Next.js Image)
- Code splitting by route
- Framer Motion animations GPU-accelerated
- CSS variables for efficient color changes
- Responsive images for different screen sizes
- Minimal dependencies (Framer, Lucide, Intersection Observer)

---

This visual guide ensures consistent implementation across all components and sections. Refer to this when making design decisions or customizations.
