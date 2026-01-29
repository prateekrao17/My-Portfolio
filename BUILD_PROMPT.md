# Product Manager Portfolio - Iterative Build Prompt
## Premium Card-Based, Story-Driven Portfolio

**Goal**: Build a premium portfolio that feels like a **product people want to buy** - minimalist surface with depth on interaction.

---

## 🎯 Core Principles

1. **Minimalist First Glance** - Headlines + Cards only, NO traditional navigation
2. **Depth on Click** - Cards expand/navigate to full details, not buttons
3. **Responsive Always** - Mobile-first, desktop-enhanced (no breakage)
4. **Story Flow** - Each section flows naturally into next
5. **Card-First Design** - Everything is a clickable card (projects, experience, skills, certs)
6. **Small, Classy Fonts** - 12-16px body, 20-32px headlines (not massive)
7. **Professional Imagery** - Every card has relevant image/icon
8. **Product Positioning** - Think: "Why would someone invest time in this?" not "Here's my resume"

---

## 📊 Page Structure (NO NAVIGATION, NO FOOTER)

```
┌─────────────────────────────┐
│  HERO (Identity)            │ ← Full screen, centered
│  Profile photo + name       │
│  Tagline + scroll hint      │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  STATS (Proof)              │ ← 4 animated counters
│  Impact at a glance         │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  PROJECTS (Work)            │ ← 2-col grid, clickable cards
│  Selected work cards        │
│  Click → Full detail page   │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  EXPERIENCE (Journey)       │ ← Timeline cards with logos
│  Uolo, GoPaisa timeline     │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  SKILLS (Capabilities)      │ ← 4 themed skill cards
│  Product, Data, Tools, AI   │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  EDUCATION (Foundation)     │ ← 2 education cards
│  MBA + B.Sc with icons      │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  CERTIFICATIONS (Validation)│ ← Grouped by provider
│  IBM + LinkedIn badges      │
└─────────────────────────────┘
         ↓ scroll
┌─────────────────────────────┐
│  CONTACT (Call to Action)   │ ← ONLY section with links
│  5 contact cards + copyright│
│  NO FOOTER, NO NAVIGATION   │
└─────────────────────────────┘
```

---

## 🏗️ BUILD ORDER (Iterative)

### PHASE 1: Foundation (Day 1)
**Goal**: Core layout with placeholder content

- [ ] Remove Navigation component from page.tsx
- [ ] Remove Footer component from page.tsx
- [ ] Update Hero.tsx with proper structure (profile photo, tagline, scroll hint)
- [ ] Verify responsive on mobile (375px) and desktop (1440px)
- [ ] Test: `npm run dev` loads without errors

**Deliverable**: Single page scroll with 7 sections, no nav/footer

---

### PHASE 2: Card System (Day 1-2)
**Goal**: Create reusable card design system

#### A. Project Cards
**Structure**: Image (300px) + Title + Subtitle + Tags → Click → Full Detail Page

**Current Issues to Fix**:
- Remove "View Details" button - ENTIRE card is clickable
- Add hover effect: -4px lift, border highlight, shadow increase
- Image should be actual project image (not emoji)
- Tags should be small badges (12px)

**Code Pattern**:
```jsx
<div onClick={() => router.push(`/projects/${project.id}`)} className="project-card group cursor-pointer">
  <div className="relative overflow-hidden">
    <img src={project.image} className="group-hover:scale-105 transition-transform" />
  </div>
  <div className="p-6">
    <h3 className="text-xl font-semibold">{project.title}</h3>
    <p className="text-sm text-gray-600">{project.tagline}</p>
    <div className="flex gap-2 mt-4 flex-wrap">
      {project.tags.map(tag => <span key={tag} className="text-xs bg-gray-100 px-2 py-1 rounded">{tag}</span>)}
    </div>
  </div>
</div>
```

#### B. Experience Cards
**Structure**: Logo + Title + Role + Achievements → Timeline layout

**Key Points**:
- Logo on left (40px square)
- Dates on right (small, gray)
- 2-3 bullet points max
- White card, silver border
- No click needed (shows full info on card)

#### C. Skill Cards
**Structure**: Icon (48px) + Category + 6-8 skills as tags/bullets

**4 Categories** (create these):
1. **Product Thinking** (PMO icon)
   - PRD/BRD Writing, User Research, Roadmaps, Journey Mapping, Agile, Feature Prioritization
   
2. **Data Capability** (📊 icon)
   - SQL, Python, Excel, Power BI, A/B Testing, KPI Tracking, Funnel Analysis
   
3. **Tools Proficiency** (🛠️ icon)
   - Figma, Jira, Notion, GitHub, WebEngage, Google Analytics, Amplitude
   
4. **AI & Tech** (🤖 icon)
   - LLMs, Conversational AI, Machine Learning, NLP, Automation, Product Strategy

#### D. Education Cards
**Structure**: Icon + Degree + Field + Institution + Duration (simple, 2 cards)

```
MBA - Finance & Ops (IET Lucknow, 2023-2025)
B.Sc - CS & Physics (DDU University, 2019-2022)
```

#### E. Certification Cards
**Structure**: Grouped by provider (IBM, LinkedIn), badge images

**Breaking Point**: Create meaningful groups:
- **IBM Professional Certificates**: Data Analyst, Product Manager (In Progress), AI Intro
- **LinkedIn Learning**: Becoming a PM, Product Management Development  
- **Link**: View all on Credly

#### F. Contact Cards
**Structure**: Icon (32px) + Label (16px) + Background with opacity

**5 Cards** (3 top row, 2 bottom on desktop):
1. 📧 Email → `mailto:theprateekrao17@gmail.com`
2. 💼 LinkedIn → LinkedIn profile
3. 💻 GitHub → GitHub profile
4. 💬 **WhatsApp** → `https://wa.me/917985015193` (NEW)
5. 📄 Resume → Download `/resume.pdf`

**Styling**:
- 180px × 180px cards
- Semi-transparent white background `rgba(255,255,255,0.1)`
- Border: `rgba(255,255,255,0.2)`
- Hover: More opaque, lift -4px
- Click: Opens link/download

---

### PHASE 3: Detail Pages (Day 2-3)
**Goal**: Full project details on dedicated pages

#### Project Detail Page Structure
**Route**: `/projects/[id]/page.tsx`

```
[Back Arrow]                          [Close ✕]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Full Width Hero Image]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Project Title
Tagline / Subtitle

THE PROBLEM (14px uppercase gray)
[2-3 paragraph description, 16px]

MY ROLE & APPROACH (14px uppercase)
[Bullet points of approach steps]

KEY RESULTS / IMPACT (14px uppercase)
[3 metrics cards in row]

SKILLS APPLIED (14px uppercase)
[Tags/badges]

[Links: GitHub, Case Study if available]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
← Back to projects | Next Project →
```

**Implementation**:
- Use Framer Motion for page transitions
- Click anywhere outside to close (modal behavior)
- Back button returns to projects section
- Next/Previous project navigation

---

### PHASE 4: Animations & Polish (Day 3-4)
**Goal**: Smooth, professional interactions

#### On Page Load
```javascript
// Hero photo: scale 0.8→1.0 fade in
// Name/tagline: slide up, stagger 0.1s
// Scroll indicator: bounce animation
```

#### On Scroll
```javascript
// Stats: counter animation when visible
// Cards: fade in + slide up on scroll trigger
// Stagger: each card delays 0.1s
```

#### On Interaction
```javascript
// Card hover: -4px translateY, shadow increase
// Card click: scale 0.98 feedback
// Page transition: fade out → fade in
```

---

## 🎨 Color & Typography (Verify in globals.css)

### Colors
```css
--royal-blue-900: #1e3a8a;
--royal-blue-600: #2563eb;
--royal-blue-400: #60a5fa;

--silver-100: #f1f5f9;
--silver-200: #e2e8f0;
--silver-400: #cbd5e1;
--silver-600: #64748b;

--text-dark: #0f172a;
--text-medium: #334155;
--text-light: #64748b;
```

### Typography (NO LARGE TITLES)
```css
12px: Captions, tags, dates
14px: Body text, labels, small content
16px: Emphasis, subheadings
20px: Card titles, section headers
24px: Section headers only
32px: Hero title ONLY
```

**Font Rules**:
- Serif nowhere (classic, not stylish)
- Inter for body, Plus Jakarta Sans for headlines
- Minimum line-height: 1.6
- Medium weight for headlines, regular for body

---

## 📱 Responsive Checklist

**Mobile (375px - 767px)**:
- [ ] Single column for all grids
- [ ] Cards full width with padding
- [ ] Touch targets ≥ 44px
- [ ] Images responsive
- [ ] Hero 100vh, other sections auto height
- [ ] No horizontal scroll

**Tablet (768px - 1023px)**:
- [ ] 2-column projects
- [ ] 2x2 skills grid
- [ ] Experiences full width
- [ ] Contact: 3 top, 2 bottom (touch friendly)

**Desktop (1024px+)**:
- [ ] 2-column projects grid
- [ ] 4 skills in 2x2 grid
- [ ] Contact: 3 top, 2 bottom row
- [ ] Max-width: 1200px container
- [ ] Smooth hover states

---

## ✅ Implementation Checklist

### Structure
- [ ] No Navigation component visible
- [ ] No Footer component (only copyright in Contact)
- [ ] 7 sections: Hero → Stats → Projects → Experience → Skills → Education → Certifications → Contact
- [ ] page.tsx imports only these 7 components
- [ ] All components responsive tested

### Cards
- [ ] Project cards: clickable, no "View Details" button
- [ ] Experience cards: timeline style with logos
- [ ] Skill cards: 4 themed categories
- [ ] Education cards: simple 2-card grid
- [ ] Certification cards: grouped by provider
- [ ] Contact cards: 5 options including WhatsApp

### Details Pages
- [ ] `/projects/[id]` page working
- [ ] Back/Close navigation working
- [ ] Responsive detail pages
- [ ] Smooth transitions

### Visual Polish
- [ ] Hover effects on all cards
- [ ] Scroll animations on sections
- [ ] Professional imagery (no emojis as placeholder images)
- [ ] Consistent spacing (24px base unit)
- [ ] Border colors: silver-200 (default), royal-blue-600 (hover)
- [ ] Shadows: subtle (0 1px 3px), hover (0 4px 12px)

### Fonts & Content
- [ ] No heading >32px except Hero h1
- [ ] All body text 14-16px
- [ ] Section headers 24px max
- [ ] Card titles 20px
- [ ] Professional copy (no "Click here")
- [ ] Empty states don't exist (remove placeholder cards)

### Responsive
- [ ] Mobile: Stack all grids to 1 column
- [ ] Tablet: 2 columns where applicable
- [ ] Desktop: Full layout (2-col projects, 2x2 skills)
- [ ] Touch-friendly tap targets
- [ ] Test on Chrome, Safari, Firefox
- [ ] Lighthouse score >90

### Content Quality
- [ ] All project images are professional (not placeholders)
- [ ] All company logos present
- [ ] Certification badges real (from Credly)
- [ ] Copy is compelling (product positioning)
- [ ] Story flows naturally

---

## 🎯 Build Commands

```bash
# Development with hot reload
npm run dev
# Visit http://localhost:3000

# Build check
npm run build

# Type check only
npm run type-check

# Format code
npm run format
```

---

## 🚀 Success Criteria

After each phase, verify:

**Phase 1**: Single page scrolls, no nav/footer, all 7 sections visible ✅

**Phase 2**: All cards styled and responsive, click handlers working ✅

**Phase 3**: Detail pages load, transitions smooth, back navigation works ✅

**Phase 4**: Animations smooth (60fps), professional polish, Lighthouse >90 ✅

---

## 🔧 Common Patterns

### Clickable Card (No Button)
```jsx
<div 
  onClick={() => router.push(...)} 
  className="cursor-pointer group border border-silver-200 hover:border-royal-blue-600 hover:-translate-y-1 transition-all"
>
  {/* Content */}
</div>
```

### Image Responsive
```jsx
<img 
  src={image} 
  alt="description"
  className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform"
/>
```

### Section Container
```jsx
<section className="py-20 px-8 max-w-5xl mx-auto">
  <h2 className="text-2xl font-semibold mb-12">{title}</h2>
  {/* Content grid */}
</section>
```

### Card Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Cards */}
</div>
```

---

## 📋 Content Gaps to Fill

**Images Needed**:
- [ ] Profile photo (circular, 180px)
- [ ] Gullak project image
- [ ] AI Coach project image
- [ ] Wealth-Tech project image
- [ ] Lead Scoring project image
- [ ] Uolo logo
- [ ] GoPaisa logo
- [ ] Certification badges (Credly export)

**Copy to Write**:
- [ ] Hero tagline (1 line, <10 words)
- [ ] Project problem statements (2-3 sentences each)
- [ ] Project approach points (3-4 bullets each)
- [ ] Skills descriptions (1 line per category)
- [ ] Experience achievements (2-3 bullets each)

**Links to Add**:
- [ ] WhatsApp link: `https://wa.me/917985015193`
- [ ] GitHub projects
- [ ] LinkedIn profile
- [ ] Resume PDF path

---

## 🎨 Final Polish Moments

1. **Whitespace**: Add breathing room between sections (60-80px padding)
2. **Consistency**: Every card has same border radius (12px), padding (24px)
3. **Typography**: Headlines bold (600+), body regular (400)
4. **Colors**: Never pure black, use text-dark (#0f172a)
5. **Shadows**: Subtle, not overdone (0 1px 3px for normal, 0 4px 12px for hover)
6. **Loading**: Smooth page transitions, no jank
7. **Accessibility**: Alt text on images, proper heading hierarchy, color contrast

---

## 🎯 NOT to Do

❌ Don't add navigation bar
❌ Don't add footer with links
❌ Don't use emoji placeholders (use real images)
❌ Don't add "View Details" buttons (cards are clickable)
❌ Don't use large title fonts (>32px except Hero)
❌ Don't group certifications randomly (by provider/category)
❌ Don't forget WhatsApp contact
❌ Don't make cards non-clickable
❌ Don't add sections not in the 8 core sections
❌ Don't use traditional resume layout

---

## 📞 Implementation Support

If stuck:
1. Check the color variables are correct in globals.css
2. Verify responsive breakpoints: sm:640px, md:768px, lg:1024px
3. Test card clicks with router.push()
4. Use Framer Motion for transitions, not CSS
5. Keep font sizes small (14-16px body is professional, not cramped)

---

**Total Build Time**: ~8-10 hours
**Deployment**: npm run build → Vercel
**Success**: Portfolio loads <2s, Lighthouse >90, mobile flawless

Start with Phase 1 → verify mobile/desktop → Phase 2 → Phase 3 → Phase 4

Good luck! 🚀
