# Product Manager Portfolio - FINAL Build Prompt for VS Code/Cursor
## Premium, Story-Driven, Card-Based Design

---

## 🎯 Core Design Philosophy

**Think: Premium Product Landing Page meets Professional Portfolio**

This is NOT a traditional portfolio. This is a **story of impact** told through elegant, clickable cards that reveal depth on interaction. Every section is a chapter in Prateek's product journey.

---

## 🎨 Design Principles

### Visual Language
- **Minimalist at first glance** - Headlines + Cards only
- **Depth on interaction** - Click cards to reveal full stories
- **Professional photography/imagery** on every card
- **Medium to small fonts** (14-16px body, 24-32px headlines)
- **No traditional navigation bar** - smooth scroll only
- **Story-driven flow** - each section flows into the next

### Color Palette - Royal Blue & Silver
```css
:root {
  /* Primary Royal Blue */
  --royal-blue-900: #1e3a8a;
  --royal-blue-600: #2563eb;
  --royal-blue-400: #60a5fa;
  
  /* Silver & Neutrals */
  --silver-100: #f1f5f9;
  --silver-200: #e2e8f0;
  --silver-400: #cbd5e1;
  --silver-600: #64748b;
  
  /* Text */
  --text-dark: #0f172a;
  --text-medium: #334155;
  --text-light: #64748b;
  
  /* Backgrounds */
  --bg-white: #ffffff;
  --bg-off-white: #f8fafc;
}
```

### Typography
```css
/* Fonts */
--font-primary: 'Inter', -apple-system, sans-serif;
--font-accent: 'Plus Jakarta Sans', sans-serif;

/* Sizes - SMALLER than typical */
--text-xs: 12px;    /* Captions */
--text-sm: 14px;    /* Body text */
--text-base: 16px;  /* Emphasis */
--text-lg: 20px;    /* Small headers */
--text-xl: 24px;    /* Section headers */
--text-2xl: 32px;   /* Page title only */
```

---

## 📱 Responsive Requirements

### Mobile First (Priority)
- **Single column layout** on mobile (<768px)
- **Touch-optimized** tap targets (min 44px)
- **Swipeable cards** where applicable
- **Fast loading** (<2s on 3G)
- **No horizontal scroll** except intentional carousels

### Desktop Enhancement
- **Max width: 1200px**, centered
- **2-column card grids** where appropriate
- **Hover states** for desktop
- **Smooth animations** on scroll

### Breakpoints
```css
/* Mobile: 0-767px (default) */
/* Tablet: 768px-1023px */
/* Desktop: 1024px+ */
```

---

## 📖 Story Flow & Structure

### The Narrative Arc
```
1. WHO → Hero (Identity)
2. PROOF → Impact Stats (Credibility)
3. WORK → Projects (Depth)
4. CRAFT → Skills & Expertise (Capability)
5. JOURNEY → Experience Timeline (Growth)
6. VALIDATION → Education & Certifications (Credentials)
7. CONNECT → Contact (Action)
```

**Total Page Length**: ~3 scroll-lengths (smooth, not rushed)

---

## 🏗️ Section-by-Section Build Instructions

---

### SECTION 1: Hero - Identity
**Height**: 100vh (full screen)
**Background**: Subtle animated gradient mesh (royal blue to silver)

```
┌─────────────────────────────────────────┐
│                                         │
│         ┌──────────────┐                │
│         │              │                │
│         │   Profile    │   ← 140px circular
│         │   Photo      │   ← Subtle border
│         │              │                │
│         └──────────────┘                │
│                                         │
│         Prateek Rao                     │ ← 32px, medium weight
│                                         │
│    Product Manager | AI & Data         │ ← 14px, silver-600
│                                         │
│   Building products that solve real    │ ← 16px, text-medium
│        human problems                   │
│                                         │
│    ┌──────────────┐  ┌──────────────┐ │
│    │ View Work ↓  │  │  Resume →    │ │ ← Buttons: subtle, rounded
│    └──────────────┘  └──────────────┘ │
│                                         │
│              ↓                          │ ← Animated scroll hint
│                                         │
└─────────────────────────────────────────┘
```

**Code Structure**:
```jsx
<section className="hero">
  <div className="hero-content">
    <img src="/profile.jpg" alt="Prateek Rao" className="hero-photo" />
    <h1>Prateek Rao</h1>
    <p className="subtitle">Product Manager | AI & Data</p>
    <p className="tagline">Building products that solve real human problems</p>
    <div className="hero-ctas">
      <button onClick={scrollToProjects} className="cta-primary">
        View Work ↓
      </button>
      <a href="/resume.pdf" className="cta-secondary">
        Resume →
      </a>
    </div>
    <div className="scroll-hint">↓</div>
  </div>
</section>
```

**Styling Notes**:
- Background: Subtle animated gradient or mesh pattern
- All text: Center-aligned
- Buttons: 44px height (mobile-friendly), rounded-lg
- Profile photo: Drop shadow for depth
- Scroll hint: Gentle bounce animation

---

### SECTION 2: Impact Stats - Proof of Value
**Height**: auto (60vh approx)
**Background**: bg-off-white

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│              Impact at a Glance                     │ ← 24px header
│                                                     │
│  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐  │
│  │  50%   │  │  25%   │  │  1.5x  │  │  30%   │  │ ← 32px numbers
│  │Reduced │  │Increased│  │Improved│  │Boosted│  │ ← 12px labels
│  │Manual  │  │User     │  │Activity│  │Convert│  │
│  │Process │  │Engage   │  │Rates   │  │Rates  │  │
│  └────────┘  └────────┘  └────────┘  └────────┘  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**Card Specs**:
- 4 cards in row (desktop), 2x2 grid (mobile)
- White background, subtle shadow
- Royal blue for numbers
- Silver-600 for labels
- Counter animation on scroll into view

---

### SECTION 3: Projects - The Work
**Height**: auto (~150vh with spacing)
**Background**: bg-white

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│                  Selected Work                       │ ← 24px header, centered
│                                                      │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │                     │  │                     │  │
│  │  [Project Image]    │  │  [Project Image]    │  │ ← 300px height
│  │                     │  │                     │  │
│  ├─────────────────────┤  ├─────────────────────┤  │
│  │ Gullak              │  │ AI Interview Coach  │  │ ← 20px title
│  │ Financial Inclusion │  │ Career Platform     │  │ ← 14px subtitle
│  │                     │  │                     │  │
│  │ User Research • PRD │  │ PRD • AI Strategy   │  │ ← 12px tags
│  └─────────────────────┘  └─────────────────────┘  │
│                                                      │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │ [Project Image]     │  │ [Project Image]     │  │
│  │ ...                 │  │ ...                 │  │
│  └─────────────────────┘  └─────────────────────┘  │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Project Card Specs**:
- **Dimensions**: 560px × 450px (desktop), full-width (mobile)
- **Image**: 560px × 300px, cover fit
- **Content padding**: 24px
- **Border**: 1px solid silver-200
- **Hover**: Lift 4px, shadow increase, border → royal-blue
- **Click behavior**: Opens dedicated page or modal (NOT button, ENTIRE card is clickable)

**Project Images to Use**:
1. **Gullak**: Rural woman with traditional piggy bank imagery
2. **AI Interview Coach**: Professional interview setup or AI avatar
3. **Wealth-Tech**: Investment dashboard or stock charts
4. **Lead Scoring**: Funnel visualization or growth chart

**Card Component**:
```jsx
<div className="project-card" onClick={() => openProject(project.id)}>
  <div className="project-image">
    <img src={project.image} alt={project.title} />
  </div>
  <div className="project-content">
    <h3>{project.title}</h3>
    <p className="project-subtitle">{project.tagline}</p>
    <div className="project-tags">
      {project.tags.map(tag => (
        <span key={tag} className="tag">{tag}</span>
      ))}
    </div>
  </div>
</div>
```

**Click Behavior - Project Detail Page/Modal**:

Option A: Full-screen modal (Recommended)
```
┌──────────────────────────────────────────────────────┐
│  ← Back                                          ✕   │
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │                                                │ │
│  │         Full Project Hero Image                │ │
│  │                                                │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
│  Gullak - Financial Inclusion Platform              │ ← 28px
│  Empowering Rural Women Through Digital Savings     │ ← 16px
│                                                      │
│  THE PROBLEM                                         │ ← 14px uppercase
│  Rural women in India lack access to safe...        │ ← 16px paragraph
│  [2-3 sentences]                                     │
│                                                      │
│  MY ROLE & APPROACH                                  │
│  • Conducted 15+ user research sessions              │
│  • Designed vernacular-first interface               │
│  • Built MoSCoW framework for MVP                    │
│  • Mapped GTM via SHG partnerships                   │
│                                                      │
│  KEY RESULTS                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │   15+    │  │    12    │  │  Rural   │          │
│  │Research  │  │Features  │  │  India   │          │
│  │Sessions  │  │ Defined  │  │  Market  │          │
│  └──────────┘  └──────────┘  └──────────┘          │
│                                                      │
│  SKILLS APPLIED                                      │
│  [User Research] [PRD Writing] [Vernacular UX]       │
│  [Financial Products] [GTM Strategy]                 │
│                                                      │
│  ┌──────────────┐  ┌──────────────┐                │
│  │ View GitHub  │  │ Case Study   │                │
│  └──────────────┘  └──────────────┘                │
│                                                      │
└──────────────────────────────────────────────────────┘
```

Option B: Expanded card (Alternative)
```
After clicking, card expands in place with accordion animation
showing full details below image.
```

---

### SECTION 4: Skills & Expertise - Capabilities
**Height**: auto (~80vh)
**Background**: bg-off-white

**New Approach**: Break skills into themed categories with visual cards

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│                  Capabilities                        │ ← 24px header
│                                                      │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │                     │  │                     │  │
│  │    [PM Icon]        │  │   [Data Icon]       │  │ ← 48px icon
│  │                     │  │                     │  │
│  │ Product Management  │  │  Data & Analytics   │  │ ← 20px
│  │                     │  │                     │  │
│  │ • PRD/BRD Writing   │  │ • SQL & Python      │  │ ← 14px
│  │ • User Research     │  │ • Power BI          │  │
│  │ • Roadmap Planning  │  │ • A/B Testing       │  │
│  │ • Agile/Scrum       │  │ • KPI Tracking      │  │
│  │ • Journey Mapping   │  │ • Analytics         │  │
│  └─────────────────────┘  └─────────────────────┘  │
│                                                      │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │   [Tools Icon]      │  │    [AI Icon]        │  │
│  │                     │  │                     │  │
│  │ Tools & Platforms   │  │ AI & Technology     │  │
│  │                     │  │                     │  │
│  │ • Figma • Jira      │  │ • LLMs & NLP        │  │
│  │ • Notion • GitHub   │  │ • AI Products       │  │
│  │ • WebEngage         │  │ • Machine Learning  │  │
│  │ • Google Analytics  │  │ • Automation        │  │
│  └─────────────────────┘  └─────────────────────┘  │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Skill Card Design**:
- 4 cards (2x2 grid on desktop, stack on mobile)
- White background, subtle shadow
- Icon at top (use Lucide React icons)
- Category name bold
- Skills in bullet points or tags
- Each card: 260px × 320px

**Skill Categories to Create**:
1. **Product Management**: PRD/BRD, User Research, Roadmaps, Agile, Journey Mapping, Product-Market Fit
2. **Data & Analytics**: SQL, Python, Power BI, Excel, A/B Testing, KPI Tracking, Funnel Analysis
3. **Tools & Platforms**: Figma, Jira, Notion, GitHub, WebEngage, Google Analytics, Amplitude
4. **AI & Technology**: LLMs, NLP, AI Products, Machine Learning, Automation, Conversational AI

---

### SECTION 5: Experience - The Journey
**Height**: auto (~100vh)
**Background**: bg-white

**Design**: Timeline cards with company logos

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│                 Professional Journey                 │ ← 24px header
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │ [Uolo Logo]                     Sept 2025 →    │ │
│  │                                                │ │
│  │ Junior Product Associate                       │ │ ← 18px
│  │ Uolo.com                                       │ │ ← 14px, silver-600
│  │                                                │ │
│  │ • Built AI-powered learning solutions         │ │ ← 14px
│  │ • Reduced manual processes by 50%             │ │
│  │ • Led product lifecycle for Tekie platform    │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │ [Uolo Logo]                Mar - Aug 2025      │ │
│  │                                                │ │
│  │ Product Intern                                 │ │
│  │ Uolo.com                                       │ │
│  │                                                │ │
│  │ • Improved user activity by 1.5x              │ │
│  │ • Owned GTM for learning products             │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
│  ┌────────────────────────────────────────────────┐ │
│  │ [GoPaisa Logo]              Aug 24 - Feb 25    │ │
│  │                                                │ │
│  │ Analyst Intern                                 │ │
│  │ GoPaisa.com                                    │ │
│  │                                                │ │
│  │ • Increased acquisition by 10%                │ │
│  │ • Boosted retention by 30%                    │ │
│  └────────────────────────────────────────────────┘ │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Experience Card Specs**:
- Full-width cards (max 800px centered)
- White background, 1px silver border
- Company logo: 40px × 40px (top left)
- Dates: Top right, 12px, silver-600
- Role: 18px, bold
- Company: 14px, silver-600
- Bullet points: 14px, 3 max per role
- Spacing: 32px between cards

---

### SECTION 6: Education & Certifications - Credentials
**Height**: auto (~80vh)
**Background**: bg-off-white

**Split into two sub-sections**:

#### 6A: Education
```
┌──────────────────────────────────────────────────────┐
│                   Education                          │ ← 24px
│                                                      │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │                     │  │                     │  │
│  │ [University Icon]   │  │ [University Icon]   │  │
│  │                     │  │                     │  │
│  │ MBA                 │  │ B.Sc                │  │ ← 18px
│  │ Finance & Ops       │  │ CS & Physics        │  │ ← 14px
│  │                     │  │                     │  │
│  │ IET Lucknow         │  │ DDU University      │  │ ← 13px silver
│  │ 2023 - 2025         │  │ 2019 - 2022         │  │
│  └─────────────────────┘  └─────────────────────┘  │
│                                                      │
└──────────────────────────────────────────────────────┘
```

#### 6B: Certifications
**Group by provider**:

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│  IBM Certifications                                  │ ← 18px
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ [Badge]  │  │ [Badge]  │  │ [Badge]  │          │
│  │          │  │          │  │          │          │
│  │   Data   │  │ Product  │  │   AI     │          │
│  │ Analyst  │  │ Manager  │  │  Intro   │          │
│  └──────────┘  └──────────┘  └──────────┘          │
│                                                      │
│  LinkedIn Learning                                   │
│  ┌──────────┐  ┌──────────┐                         │
│  │ [Badge]  │  │ [Badge]  │                         │
│  │          │  │          │                         │
│  │Becoming  │  │   PM     │                         │
│  │   PM     │  │ Roadmap  │                         │
│  └──────────┘  └──────────┘                         │
│                                                      │
│           [View All Credentials →]                   │
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Certification Badge Design**:
- Use actual Credly badge images (140px × 140px)
- White background card
- Subtle shadow on hover
- Clickable → opens credential verification
- Title below badge: 13px

**Group Structure**:
1. **IBM Certifications**: Data Analyst, Product Manager (In Progress), AI Introduction
2. **LinkedIn Learning**: Becoming a PM, Product Management Development
3. **Link to Credly**: https://www.credly.com/users/prateek-rao.5058c6ad

---

### SECTION 7: Contact - Let's Connect
**Height**: 60vh
**Background**: Gradient (royal-blue-900 to royal-blue-600)

```
┌──────────────────────────────────────────────────────┐
│                                                      │
│                                                      │
│           Let's Build Something Together             │ ← 28px, white
│                                                      │
│     Open to APM/PM roles with mission-driven teams  │ ← 16px, silver-200
│                                                      │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐       │
│  │           │  │           │  │           │       │
│  │   [📧]    │  │   [💼]    │  │   [💻]    │       │ ← Icons 32px
│  │           │  │           │  │           │       │
│  │   Email   │  │ LinkedIn  │  │  GitHub   │       │ ← 16px white
│  │           │  │           │  │           │       │
│  └───────────┘  └───────────┘  └───────────┘       │
│                                                      │
│  ┌───────────┐  ┌───────────┐                       │
│  │           │  │           │                       │
│  │   [💬]    │  │   [📄]    │                       │
│  │           │  │           │                       │
│  │ WhatsApp  │  │  Resume   │                       │ ← NEW: WhatsApp
│  │           │  │           │                       │
│  └───────────┘  └───────────┘                       │
│                                                      │
│              Gurugram, India                         │ ← 14px, silver-300
│                                                      │
└──────────────────────────────────────────────────────┘
```

**Contact Card Specs**:
- 5 cards (3 top row, 2 bottom row on desktop; stack on mobile)
- Background: rgba(255,255,255,0.1) (semi-transparent white)
- Border: 1px solid rgba(255,255,255,0.2)
- Size: 180px × 180px
- Icon: 32px, white
- Label: 16px, white
- Hover: Background becomes more opaque, lift effect
- Click: Opens respective platform

**Contact Links**:
```jsx
const contacts = [
  {
    icon: '📧',
    label: 'Email',
    link: 'mailto:theprateekrao17@gmail.com',
    value: 'theprateekrao17@gmail.com'
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/prateek-rao-9b2a43285/',
  },
  {
    icon: '💻',
    label: 'GitHub',
    link: 'https://github.com/prateekrao17',
  },
  {
    icon: '💬',
    label: 'WhatsApp',
    link: 'https://wa.me/917985015193', // Format: country code + number
  },
  {
    icon: '📄',
    label: 'Resume',
    link: '/resume.pdf',
    download: true
  }
]
```

**NO FOOTER WITH NAVIGATION** - Contact section IS the footer.

**Instead, add small copyright line**:
```
┌──────────────────────────────────────────────────────┐
│                                                      │
│  Built with ❤️ by Prateek Rao • © 2026             │ ← 12px, centered
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## 🎨 Card Design System

### Base Card Styles
```css
.card {
  background: var(--bg-white);
  border: 1px solid var(--silver-200);
  border-radius: 12px;
  padding: 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(30, 58, 138, 0.12);
  border-color: var(--royal-blue-600);
}

.card:active {
  transform: translateY(-2px);
}
```

### Card Variants

#### Project Card
```css
.project-card {
  padding: 0;
  overflow: hidden;
  cursor: pointer;
}

.project-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
}

.project-card .content {
  padding: 24px;
}
```

#### Skill Card
```css
.skill-card {
  text-align: center;
  padding: 32px;
  min-height: 320px;
}

.skill-card .icon {
  font-size: 48px;
  margin-bottom: 16px;
}
```

#### Experience Card
```css
.experience-card {
  position: relative;
  padding: 24px;
  padding-left: 80px; /* Space for logo */
}

.experience-card .logo {
  position: absolute;
  left: 24px;
  top: 24px;
  width: 40px;
  height: 40px;
}
```

---

## 🎭 Animations

### On Page Load
```javascript
// Hero section
gsap.from('.hero-photo', { 
  scale: 0.8, 
  opacity: 0, 
  duration: 0.8, 
  ease: 'power3.out' 
})

gsap.from('.hero h1', { 
  y: 20, 
  opacity: 0, 
  duration: 0.6, 
  delay: 0.3 
})

gsap.from('.hero .subtitle', { 
  y: 20, 
  opacity: 0, 
  duration: 0.6, 
  delay: 0.5 
})
```

### On Scroll (Intersection Observer)
```javascript
// Stats counter animation
const animateCounter = (element, target) => {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 30);
}

// Card reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});
```

```css
.card {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.6s ease-out;
}

.card.reveal {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger effect */
.card:nth-child(1) { transition-delay: 0s; }
.card:nth-child(2) { transition-delay: 0.1s; }
.card:nth-child(3) { transition-delay: 0.2s; }
.card:nth-child(4) { transition-delay: 0.3s; }
```

### Hover Animations
```css
/* Smooth lift on cards */
@keyframes lift {
  to {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(30, 58, 138, 0.12);
  }
}

.card:hover {
  animation: lift 0.3s forwards;
}

/* Button hover */
.cta-primary:hover {
  background: var(--royal-blue-900);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
}
```

---

## 📂 Project Structure

```
portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpg                    ← Your photo
│   │   ├── hero-bg.svg                    ← Background pattern
│   │   ├── projects/
│   │   │   ├── gullak-cover.jpg           ← Project covers
│   │   │   ├── gullak-detail.jpg          ← Detailed views
│   │   │   ├── ai-coach-cover.jpg
│   │   │   ├── ai-coach-detail.jpg
│   │   │   ├── wealth-tech-cover.jpg
│   │   │   ├── wealth-tech-detail.jpg
│   │   │   ├── lead-scoring-cover.jpg
│   │   │   └── lead-scoring-detail.jpg
│   │   ├── companies/
│   │   │   ├── uolo-logo.png              ← Company logos
│   │   │   └── gopaisa-logo.png
│   │   └── certifications/
│   │       ├── ibm-data-analyst.png       ← Credly badges
│   │       ├── ibm-product-manager.png
│   │       ├── ibm-ai-intro.png
│   │       └── linkedin-pm.png
│   └── resume.pdf                         ← Your resume
├── src/
│   ├── app/
│   │   ├── page.jsx                       ← Main page (all sections)
│   │   ├── layout.jsx                     ← Root layout
│   │   ├── globals.css                    ← Global styles
│   │   └── projects/
│   │       └── [id]/
│   │           └── page.jsx               ← Individual project pages
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectDetail.jsx              ← Full project view
│   │   ├── Skills.jsx
│   │   ├── SkillCard.jsx
│   │   ├── Experience.jsx
│   │   ├── ExperienceCard.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── ContactCard.jsx
│   ├── data/
│   │   ├── projects.js                    ← Project data
│   │   ├── skills.js                      ← Skills data
│   │   ├── experience.js                  ← Work history
│   │   ├── education.js                   ← Education data
│   │   └── certifications.js              ← Cert data
│   ├── hooks/
│   │   ├── useScrollAnimation.js          ← Scroll triggers
│   │   └── useIntersectionObserver.js
│   └── styles/
│       ├── variables.css                  ← Color variables
│       └── animations.css                 ← Keyframes
├── tailwind.config.js
├── next.config.js
├── package.json
└── README.md
```

---

## 📊 Data Files Structure

### projects.js
```javascript
export const projects = [
  {
    id: 'gullak',
    title: 'Gullak',
    subtitle: 'Financial Inclusion Platform',
    tagline: 'Empowering Rural Women Through Digital Savings',
    coverImage: '/images/projects/gullak-cover.jpg',
    detailImage: '/images/projects/gullak-detail.jpg',
    tags: ['User Research', 'PRD', 'Vernacular UX', 'GTM'],
    
    problem: 'Rural women in India lack access to safe, structured savings products that respect their cultural savings habits. Traditional banks feel intimidating, informal savings circles lack security, and existing digital solutions assume literacy and smartphone access.',
    
    role: 'Product Strategy, User Research, PRD Design, MVP Definition',
    
    approach: [
      'Conducted 15+ user research sessions with rural women to understand savings behaviors',
      'Designed vernacular-first, voice-enabled interface for low-literacy users',
      'Built MoSCoW framework to prioritize MVP features (offline tracker, simple transactions)',
      'Mapped go-to-market strategy through Self-Help Groups and Bank Sakhis partnerships'
    ],
    
    results: [
      {
        metric: '15+',
        label: 'User Research Sessions',
        description: 'Deep interviews with target users'
      },
      {
        metric: '12',
        label: 'MVP Features Defined',
        description: 'Prioritized using MoSCoW'
      },
      {
        metric: 'Rural India',
        label: 'Target Market',
        description: 'Focus on financial inclusion'
      }
    ],
    
    skillsApplied: [
      'User Research',
      'PRD Writing',
      'Vernacular UX Design',
      'Financial Products',
      'GTM Strategy',
      'Community Partnerships'
    ],
    
    links: {
      github: 'https://github.com/prateekrao17/Gullak--Proof-of-concept',
      caseStudy: 'https://www.linkedin.com/posts/...' // Add actual link
    },
    
    testimonial: null // Optional: Add user quotes later
  },
  
  {
    id: 'ai-interview-coach',
    title: 'AI Interview Coach',
    subtitle: 'Career Preparation Platform',
    tagline: 'AI-Powered Interview Practice with Personalized Feedback',
    coverImage: '/images/projects/ai-coach-cover.jpg',
    detailImage: '/images/projects/ai-coach-detail.jpg',
    tags: ['PRD', 'AI Strategy', 'Product Design'],
    
    problem: 'Job seekers lack access to realistic interview practice and personalized feedback. Mock interviews are expensive, generic, and don\'t scale. Candidates need safe environments to practice and improve.',
    
    role: 'Product Strategy, PRD Writing, Feature Prioritization, Metrics Definition',
    
    approach: [
      'Wrote comprehensive PRD with detailed user personas (job seekers, career switchers)',
      'Designed AI-driven simulation logic for behavioral and technical interviews',
      'Created conversational flow architecture using NLP for realistic interactions',
      'Defined north-star metrics (activation, retention, interview success rate)'
    ],
    
    results: [
      {
        metric: 'Full PRD',
        label: 'Product Documentation',
        description: 'Complete technical specs'
      },
      {
        metric: '5',
        label: 'User Personas',
        description: 'Job seekers to executives'
      },
      {
        metric: '8',
        label: 'Success Metrics',
        description: 'Activation to revenue'
      }
    ],
    
    skillsApplied: [
      'PRD Writing',
      'AI Product Strategy',
      'Metrics Definition',
      'User Persona Development',
      'Feature Prioritization'
    ],
    
    links: {
      github: 'https://github.com/prateekrao17/AI-Interview-Coach',
      caseStudy: null
    }
  },
  
  {
    id: 'wealth-tech',
    title: 'Wealth-Tech Funnel Optimization',
    subtitle: 'Investment Platform',
    tagline: 'Reducing Drop-off in Mutual Fund Investment Journey',
    coverImage: '/images/projects/wealth-tech-cover.jpg',
    detailImage: '/images/projects/wealth-tech-detail.jpg',
    tags: ['Funnel Optimization', 'B2B Product', 'UX Design'],
    
    problem: 'Only 11% of users viewing mutual fund details actually invest. Beginners face information overload, complex financial jargon, and decision paralysis without guidance. Advisors can\'t scale manual education.',
    
    role: 'Product Analysis, UX Design, Journey Mapping',
    
    approach: [
      'Analyzed funnel to identify critical drop-off points (post fund details view)',
      'Designed dual-track system: automated education for users, control center for advisors',
      'Built smart profiling and pre-consultation flow to reduce advisor workload',
      'Simplified choice architecture from 500+ funds to advisor-recommended top 5'
    ],
    
    results: [
      {
        metric: 'Dual-Track',
        label: 'System Design',
        description: 'Users + advisors'
      },
      {
        metric: '500 → 5',
        label: 'Funds Simplified',
        description: 'Choice architecture'
      },
      {
        metric: 'Automated',
        label: 'Pre-Consultation',
        description: 'Scale advisor capacity'
      }
    ],
    
    skillsApplied: [
      'Funnel Optimization',
      'B2B Product Design',
      'UX Research',
      'Behavioral Design',
      'Journey Mapping'
    ],
    
    links: {
      github: null,
      caseStudy: 'https://www.linkedin.com/posts/...' // Add actual link
    }
  },
  
  {
    id: 'lead-scoring',
    title: 'Product-Led Funnel & Lead Scoring',
    subtitle: 'Growth Optimization',
    tagline: 'Intent-Based Lead Qualification for Product-Led Growth',
    coverImage: '/images/projects/lead-scoring-cover.jpg',
    detailImage: '/images/projects/lead-scoring-detail.jpg',
    tags: ['Growth Strategy', 'PLG', 'Analytics'],
    
    problem: 'Sales teams waste 60% of time on cold leads with no buying intent. No visibility into user behavior until outreach. Need automated qualification system for product-led growth model.',
    
    role: 'Product Strategy, Growth Analytics, System Design',
    
    approach: [
      'Designed intent signal tracking system (pricing visits, feature usage, cart abandonment)',
      'Created automated lead scoring algorithm to classify users by buying intent',
      'Built system where users self-qualify 24/7 without sales intervention',
      'Shifted sales focus from prospecting to closing high-intent deals'
    ],
    
    results: [
      {
        metric: '15+',
        label: 'Intent Signals',
        description: 'Tracked behaviors'
      },
      {
        metric: '60%',
        label: 'Sales Time Saved',
        description: 'From prospecting'
      },
      {
        metric: '100%',
        label: 'Qualification Automation',
        description: 'Reduced CAC'
      }
    ],
    
    skillsApplied: [
      'Growth Strategy',
      'Product-Led Growth',
      'Analytics & Tracking',
      'Lead Scoring Models',
      'Automation Design'
    ],
    
    links: {
      github: null,
      caseStudy: 'https://www.linkedin.com/posts/...' // Add actual link
    }
  }
]
```

### skills.js
```javascript
export const skills = [
  {
    id: 'product-management',
    title: 'Product Management',
    icon: '📋', // or use Lucide React: <ClipboardList />
    description: 'End-to-end product thinking',
    skills: [
      'PRD/BRD Writing',
      'User Research & Interviews',
      'Roadmap Planning',
      'Agile/Scrum Methodology',
      'Journey Mapping',
      'Product-Market Fit',
      'Feature Prioritization (RICE, MoSCoW)',
      'Sprint Planning'
    ]
  },
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    icon: '📊', // or <BarChart3 />
    description: 'Data-driven decision making',
    skills: [
      'SQL & Python',
      'Power BI & Excel',
      'Google Analytics',
      'Amplitude & Mixpanel',
      'A/B Testing & Experimentation',
      'KPI Tracking & Metrics',
      'Funnel Analysis',
      'User Segmentation'
    ]
  },
  {
    id: 'tools-platforms',
    title: 'Tools & Platforms',
    icon: '🛠️', // or <Wrench />
    description: 'Technical collaboration',
    skills: [
      'Figma (Design)',
      'Jira (Project Management)',
      'Notion (Documentation)',
      'GitHub (Version Control)',
      'WebEngage (Engagement)',
      'Amplitude (Analytics)',
      'ERP Systems'
    ]
  },
  {
    id: 'ai-technology',
    title: 'AI & Technology',
    icon: '🤖', // or <Brain />
    description: 'AI-powered products',
    skills: [
      'LLMs & NLP',
      'AI Product Strategy',
      'Machine Learning Basics',
      'Conversational AI',
      'Automation & Workflows',
      'AI-Driven Features'
    ]
  }
]
```

### experience.js
```javascript
export const experience = [
  {
    id: 'uolo-jpa',
    company: 'Uolo.com',
    logo: '/images/companies/uolo-logo.png',
    role: 'Junior Product Associate',
    type: 'Full-time',
    duration: 'Sept 2025 - Present',
    durationShort: '5 mos',
    location: 'Gurugram, Haryana, India',
    
    achievements: [
      'Built AI-powered learning solutions leveraging LLMs (assignment review AI, conversational AI for English speaking)',
      'Reduced manual processes by 50% through internal supply chain management system',
      'Led product lifecycle for Tekie coding platform and robotics integrations',
      'Increased classroom app engagement by 25% through cross-functional collaboration'
    ],
    
    skills: ['AI Products', 'PRD', 'Cross-functional Leadership']
  },
  {
    id: 'uolo-intern',
    company: 'Uolo.com',
    logo: '/images/companies/uolo-logo.png',
    role: 'Product Intern',
    type: 'Internship',
    duration: 'March 2025 - Aug 2025',
    durationShort: '6 mos',
    location: 'Gurugram, Haryana, India',
    
    achievements: [
      'Improved user activity rates by 1.5x through behavioral data analysis',
      'Owned end-to-end GTM for learning products contributing to revenue growth',
      'Designed streamlined reporting workflows enhancing operational efficiency'
    ],
    
    skills: ['Data Analysis', 'GTM Strategy', 'Product Operations']
  },
  {
    id: 'gopaisa',
    company: 'GoPaisa.com',
    logo: '/images/companies/gopaisa-logo.png',
    role: 'Analyst Intern',
    type: 'Internship',
    duration: 'Aug 2024 - Feb 2025',
    durationShort: '7 mos',
    location: 'Noida, Uttar Pradesh, India',
    
    achievements: [
      'Increased user acquisition by 10% and retention by 30% through funnel optimization',
      'Boosted conversion rates by 30% using WebEngage targeted campaigns',
      'Drove 1.5x YoY growth by tracking and optimizing core KPIs (CAC, LTV)'
    ],
    
    skills: ['Growth Analytics', 'A/B Testing', 'User Acquisition']
  }
]
```

### education.js
```javascript
export const education = [
  {
    id: 'mba',
    degree: 'MBA',
    field: 'Finance & Operations',
    institution: 'Institute of Engineering and Technology, Lucknow',
    institutionShort: 'IET Lucknow',
    duration: '2023 - 2025',
    icon: '🎓',
    description: 'Focus on product management, operations, and financial analysis'
  },
  {
    id: 'bsc',
    degree: 'B.Sc',
    field: 'Computer Science & Physics',
    institution: 'Deen Dayal Upadhyay University',
    institutionShort: 'DDU University',
    duration: '2019 - 2022',
    icon: '🎓',
    description: 'Foundation in programming, algorithms, and analytical thinking'
  }
]
```

### certifications.js
```javascript
export const certifications = {
  ibm: [
    {
      id: 'ibm-data-analyst',
      title: 'IBM Data Analyst Professional Certificate',
      provider: 'IBM',
      issueDate: '2024',
      credentialId: null,
      badgeImage: '/images/certifications/ibm-data-analyst.png',
      skills: ['SQL', 'Python', 'Excel', 'Data Visualization'],
      verificationUrl: 'https://www.credly.com/users/prateek-rao.5058c6ad'
    },
    {
      id: 'ibm-product-manager',
      title: 'IBM Product Manager Professional Certificate',
      provider: 'IBM',
      issueDate: 'In Progress (2025)',
      credentialId: null,
      badgeImage: '/images/certifications/ibm-product-manager.png',
      skills: ['Product Strategy', 'Agile', 'GTM', 'Lifecycle Management'],
      verificationUrl: null
    },
    {
      id: 'ibm-ai-intro',
      title: 'Introduction to Artificial Intelligence (AI)',
      provider: 'IBM',
      issueDate: 'Nov 2025',
      credentialId: 'XI3J9IAKES3A',
      badgeImage: '/images/certifications/ibm-ai-intro.png',
      skills: ['AI Fundamentals', 'Machine Learning Basics'],
      verificationUrl: 'https://www.credly.com/badges/...'
    }
  ],
  linkedin: [
    {
      id: 'linkedin-pm',
      title: 'Becoming a Product Manager: A Complete Guide',
      provider: 'LinkedIn Learning',
      issueDate: 'Sept 2025',
      credentialId: null,
      badgeImage: '/images/certifications/linkedin-pm.png',
      skills: ['Product Management', 'Problem Solving', 'AI in PM'],
      verificationUrl: 'https://www.linkedin.com/learning/certificates/...'
    }
  ]
}
```

---

## 🔧 Implementation Guide

### Step 1: Setup (30 minutes)
```bash
# Create Next.js project
npx create-next-app@latest portfolio --typescript --tailwind --app
cd portfolio

# Install dependencies
npm install framer-motion lucide-react gsap

# Install image optimization
npm install sharp
```

### Step 2: Configure Theme (15 minutes)

**src/app/globals.css**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Colors */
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
    --bg-white: #ffffff;
    --bg-off-white: #f8fafc;
  }
  
  * {
    @apply border-border;
  }
  
  body {
    @apply bg-white text-text-medium font-[family-name:var(--font-inter)];
    font-size: 14px;
    line-height: 1.6;
  }
  
  h1, h2, h3, h4, h5, h6 {
    @apply font-[family-name:var(--font-jakarta)];
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  
  .container-custom {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }
}

/* Smooth scroll */
html {
  scroll-behavior: smooth;
}

/* Hide scrollbar but keep functionality */
body::-webkit-scrollbar {
  width: 8px;
}

body::-webkit-scrollbar-track {
  background: var(--silver-100);
}

body::-webkit-scrollbar-thumb {
  background: var(--silver-400);
  border-radius: 4px;
}

body::-webkit-scrollbar-thumb:hover {
  background: var(--royal-blue-600);
}
```

**tailwind.config.js**:
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'royal-blue': {
          900: '#1e3a8a',
          600: '#2563eb',
          400: '#60a5fa',
        },
        'silver': {
          100: '#f1f5f9',
          200: '#e2e8f0',
          400: '#cbd5e1',
          600: '#64748b',
        }
      },
      fontFamily: {
        inter: ['var(--font-inter)'],
        jakarta: ['var(--font-jakarta)'],
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '20px',
        'xl': '24px',
        '2xl': '32px',
      }
    },
  },
  plugins: [],
}
```

### Step 3: Build Components (5-6 hours)

**Component Order** (build in this sequence):
1. Hero.jsx (30 min)
2. Stats.jsx (20 min)
3. ProjectCard.jsx (40 min)
4. Projects.jsx (30 min)
5. SkillCard.jsx (20 min)
6. Skills.jsx (30 min)
7. ExperienceCard.jsx (30 min)
8. Experience.jsx (20 min)
9. Education.jsx (30 min)
10. Certifications.jsx (30 min)
11. ContactCard.jsx (20 min)
12. Contact.jsx (20 min)

### Step 4: Add Animations (1 hour)

Use Intersection Observer for scroll animations:

**hooks/useIntersectionObserver.js**:
```javascript
import { useEffect, useRef, useState } from 'react'

export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting)
    }, {
      threshold: 0.2,
      ...options
    })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [options])

  return [ref, isIntersecting]
}
```

### Step 5: Responsive Design (1 hour)

Test on these breakpoints:
- Mobile: 375px (iPhone SE)
- Tablet: 768px (iPad)
- Desktop: 1440px (MacBook)

### Step 6: Optimize & Deploy (1 hour)

```bash
# Build for production
npm run build

# Test production build locally
npm start

# Deploy to Vercel
vercel --prod
```

---

## ✅ Quality Checklist

### Design
- [ ] Royal blue & silver theme consistently applied
- [ ] All text uses medium to small fonts (14-16px body)
- [ ] Cards have consistent hover states
- [ ] No traditional navigation bar
- [ ] Contact section is the footer
- [ ] WhatsApp contact included
- [ ] Professional images on all project cards
- [ ] Minimalist approach - headlines + cards only

### Content
- [ ] All 4 projects included with proper images
- [ ] Skills broken into 4 themed categories
- [ ] Certifications grouped by provider (IBM, LinkedIn)
- [ ] Education displayed with 2 cards
- [ ] Experience shows company logos
- [ ] Impact stats animated with counters
- [ ] Story flows naturally from section to section

### Interaction
- [ ] Entire cards are clickable (not just buttons)
- [ ] Project cards open to full detail view
- [ ] Cards have highlight/hover states
- [ ] Smooth scroll to sections works
- [ ] Animations trigger on scroll
- [ ] Contact cards open respective platforms

### Mobile
- [ ] Single column layout on mobile
- [ ] Touch targets ≥ 44px
- [ ] Text readable without zooming
- [ ] Images optimized and responsive
- [ ] Fast loading (<2s on 3G)
- [ ] No horizontal scroll (except intentional)

### Technical
- [ ] Performance score >90 (Lighthouse)
- [ ] Accessibility score >95
- [ ] SEO meta tags configured
- [ ] Images optimized (WebP format)
- [ ] Smooth animations (60fps)
- [ ] Works on Chrome, Safari, Firefox

---

## 🎯 Success Metrics

After launch, you should be able to:
- ✅ Load the page in <2 seconds on 3G
- ✅ Navigate entire portfolio in <5 minutes
- ✅ Understand your product thinking from projects
- ✅ See all credentials and validations
- ✅ Contact you via 5 different methods
- ✅ View portfolio on mobile without issues

---

## 📝 Final Notes

### What Makes This Different
1. **Product-first storytelling** - Not a resume, a product showcase
2. **Minimalist yet deep** - Clean surface, depth on click
3. **Card-based everything** - Consistent interaction pattern
4. **No traditional navigation** - Smooth story flow
5. **Mobile-first** - Built for touch, enhanced for desktop
6. **Professional imagery** - Every project has visual identity

### Iteration Strategy
**V1 (Week 1)**: Build core structure with placeholder images
**V2 (Week 2)**: Add real project images and polish animations
**V3 (Week 3)**: Collect feedback and refine based on user testing

### Content Creation Tasks
- [ ] Professional headshot (140px circular)
- [ ] 4 project cover images (560×300px each)
- [ ] 4 project detail images (full-width hero)
- [ ] Company logos (Uolo, GoPaisa)
- [ ] Download certification badges from Credly
- [ ] Export resume as PDF
- [ ] Write project descriptions (problem, approach, results)

---

## 🚀 Ready to Build!

**Timeline**: 
- Day 1-2: Setup + Core sections
- Day 3-4: Polish + Animations  
- Day 5: Testing + Deploy

**You've got this!** Follow the structure, maintain consistency, and ship a portfolio that showcases your product thinking. 

Remember: **Less is more**. Keep it clean, make it clickable, tell the story.

Good luck! 🎉
