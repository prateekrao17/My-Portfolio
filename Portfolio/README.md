# Prateek Rao - Product Manager Portfolio

🎉 **ULTRA-SCANNABLE REDESIGN** - Premium card-based portfolio redesigned January 2026!

A professional, story-driven portfolio website showcasing my experience as a Product Manager specializing in AI-powered products, data analytics, and finance/wealth-tech.

## 🎯 Overview

This portfolio is a **premium, scannable design** that tells your story in ~2.5 scrolls:

- **Scannable Hero** - Profile, title, tagline, CTAs (100vh)
- **Impact Stats** - 4 key metrics in compact cards (40vh)
- **Work Showcase** - 17 projects in 5 categories, click for details (120vh)
- **Methods & Skills** - 6 method cards showing your PM approach (80vh)
- **Professional Journey** - Experience with expand/collapse, education (80vh)
- **Contact** - 8 ways to connect in one place (50vh)

### Key Features
✨ **Click-to-reveal** design - minimal at front, deep on interaction  
📱 **Mobile-first** responsive - works perfectly on all devices  
🎨 **Royal Blue & Silver** - premium color palette  
⚡ **Smooth animations** - Framer Motion throughout  
♿ **Fully accessible** - WCAG AA compliant  
🔄 **Expandable cards** - experience, projects, academic sections  


## 🛠 Technology Stack

- **Framework**: Next.js 16 (React)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React & React Icons
- **Fonts**: Google Fonts (DM Sans, Plus Jakarta Sans, Inter, Work Sans, JetBrains Mono)
- **Hosting**: Ready for Vercel/Netlify

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── components/              # React components
│   │   ├── Hero.tsx            # Compact hero section
│   │   ├── Stats.tsx           # 4-stat card grid
│   │   ├── WorkShowcase.tsx    # 17 projects in 5 categories ✨ NEW
│   │   ├── Methods.tsx         # 6 method cards + callout ✨ NEW
│   │   ├── Experience.tsx      # Expandable experience cards
│   │   ├── Education.tsx       # Education + certifications
│   │   ├── Contact.tsx         # 8 contact links
│   │   ├── Navigation.tsx      # Header navigation
│   │   └── [Legacy components] # ProjectCard, Skills, etc.
│   ├── data/
│   │   ├── projects.ts         # 17 projects in 5 categories ✨ UPDATED
│   │   ├── methods.ts          # Methods & frameworks ✨ NEW
│   │   ├── experience.ts       # Work experience & skills
│   │   ├── personal.ts         # Personal info
│   │   └── credentials.ts      # Certifications
│   ├── app/
│   │   ├── globals.css         # Design system, colors, utilities ✨ UPDATED
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Main page with all sections
│   └── public/
│       └── resume.pdf          # Downloadable resume
├── COMPLETION_SUMMARY.md        # ✨ NEW: What was built
├── IMPLEMENTATION_SUMMARY.md    # ✨ NEW: Technical details
├── VISUAL_GUIDE.md             # ✨ NEW: Design specifications
├── TESTING_LAUNCH_GUIDE.md     # ✨ NEW: Testing & deployment
├── FILES_INDEX.md              # ✨ NEW: File organization
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

**✨ = New or significantly updated files**

## 🎨 Design System

### Color Palette
- **Primary Light**: #6B9AC4 (Silver Blue)
- **Primary Dark**: #4A7BA7 (Deep Silver Blue)
- **Accent**: #2C5F8D (Deep Blue)
- **Background**: #FFFFFF (White)
- **Light Background**: #F8FAFB
- **Gray Light**: #E8EEF2
- **Gray Dark**: #2D3748

### Typography
- **Headlines**: Plus Jakarta Sans, DM Sans
- **Body**: Inter, Work Sans
- **Code/Data**: JetBrains Mono

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation & Development

```bash
# Navigate to portfolio directory
cd portfolio

# Install dependencies (if needed)
npm install

# Run development server
npm run dev

# Open browser and navigate to http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

## 📝 Content Customization

### Update Personal Information
Edit [src/data/personal.ts](src/data/personal.ts)

### Update Projects
Edit [src/data/projects.ts](src/data/projects.ts) - includes title, problem, approach, results, metrics

### Update Experience
Edit [src/data/experience.ts](src/data/experience.ts) - work history and skills breakdown

### Update Certifications
Edit [src/data/credentials.ts](src/data/credentials.ts) - professional credentials

## 🎬 Features & Animations

- ✨ Scroll-triggered animations for all major sections
- 📊 Counter animations for hero statistics
- 🎯 Staggered card animations for projects and skills
- 📱 Mobile-responsive design with hamburger menu
- 🌊 Smooth scroll behavior throughout

## 📱 Responsive Design

Optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Ultra-wide displays (1400px+)

## 🔍 SEO & Accessibility

- ✅ WCAG AA compliant
- ✅ Semantic HTML structure
- ✅ Meta tags for social sharing
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ⚡ Fast load times (<2s target)

## 📊 Main Sections

1. **Hero** - Headline, subheading, 4 key stats, CTAs
2. **About** - Philosophy, role, focus areas, achievements
3. **Projects** - 4 featured case studies with metrics
4. **Experience** - Timeline with highlights and skills
5. **Skills** - PM, Analytics, and Tools (30+ skills)
6. **Certifications** - Credentials with links
7. **Contact** - Email, LinkedIn, GitHub, quick links
8. **Footer** - Navigation, social links, copyright

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

## 🐛 Troubleshooting

### Build Errors
```bash
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Development Server Issues
```bash
npm run dev -- --port 3001  # Use different port
```

## 📦 Key Dependencies

- `next` - React framework
- `react` & `react-dom` - UI library
- `framer-motion` - Animations
- `lucide-react` - Icons
- `react-intersection-observer` - Scroll detection
- `tailwindcss` - Styling

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React Icons](https://lucide.dev)

## 👤 Portfolio Information

**Prateek Rao** - Product Manager  
📧 theprateekrao17@gmail.com  
📍 Gurugram, Haryana, India

- [LinkedIn](https://linkedin.com/in/prateek-rao-9b2a43285/)
- [GitHub](https://github.com/prateekrao17)
- [Credly Badges](https://www.credly.com/users/prateek-rao.5058c6ad)

## 📄 License

Personal use. Feel free to customize for your own needs.

---

**Version**: 1.0.0  
**Last Updated**: January 28, 2026
