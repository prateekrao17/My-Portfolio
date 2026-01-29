# Portfolio Setup & Deployment Guide

## ✅ Project Initialization Complete!

Your Prateek Rao Product Manager Portfolio has been successfully created and is ready for customization and deployment.

### Current Status
- ✅ Next.js project initialized with TypeScript
- ✅ Tailwind CSS configured
- ✅ Framer Motion & animations installed
- ✅ All 8 main sections built
- ✅ Responsive design implemented
- ✅ Development server running on `http://localhost:3000`

---

## 🚀 Quick Start

### Development
```bash
cd portfolio
npm run dev
```
Visit `http://localhost:3000` in your browser.

### Production Build
```bash
npm run build
npm start
```

---

## 📝 Customization Steps

### 1. Update Your Info
**File**: `src/data/personal.ts`
```typescript
export const personalInfo = {
  name: "Prateek Rao",
  email: "theprateekrao17@gmail.com",
  linkedin: "https://www.linkedin.com/in/prateek-rao-9b2a43285/",
  github: "https://github.com/prateekrao17",
  // Add your details here
};
```

### 2. Update Projects
**File**: `src/data/projects.ts`
- Modify the 4 featured projects
- Update problem statements, approaches, and results
- Add your project links
- Update color codes

### 3. Update Experience
**File**: `src/data/experience.ts`
- Add your work history
- Update roles and achievements
- Customize skill categories

### 4. Update Certifications
**File**: `src/data/credentials.ts`
- Add your certifications
- Include credential links and dates

### 5. Add Resume
**File**: `public/resume.pdf`
- Replace with your actual resume PDF

### 6. Update Site Metadata
**File**: `src/app/layout.tsx`
- Update title, description, and OG tags

---

## 🎨 Customization: Colors & Theme

All colors are defined in CSS variables. Edit `src/app/globals.css`:

```css
:root {
  --primary-light: #6B9AC4;     /* Silver Blue */
  --primary-dark: #4A7BA7;      /* Deep Silver Blue */
  --accent: #2C5F8D;            /* Deep Blue */
  /* ... other colors ... */
}
```

Or update Tailwind classes throughout components:
- Change `bg-[#6B9AC4]` to your preferred color
- Update text colors: `text-[#6B9AC4]`
- Modify gradients: `from-[#6B9AC4] to-[#2C5F8D]`

---

## 📊 Adding Project Images

1. Add project images to `public/projects/`
   - `gullak.png`
   - `ai-coach.png`
   - `wealth-tech.png`
   - `lead-scoring.png`

2. Update the `image` field in `src/data/projects.ts`

Note: Currently using emoji placeholders (📊) - replace with actual images.

---

## 🌐 Domain & Hosting Setup

### Option 1: Vercel (Recommended for Next.js)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel
   ```
   - Follow the prompts
   - Connect your GitHub account
   - Select your repository
   - Vercel will auto-detect Next.js settings

3. **Custom Domain**
   - In Vercel dashboard, go to Settings → Domains
   - Add your custom domain
   - Update DNS records (instructions provided)

### Option 2: Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod --dir=.next
   ```

3. **Or use Netlify UI**
   - Drag and drop `.next` folder or connect GitHub

### Option 3: Self-Hosted (Docker)

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t portfolio .
docker run -p 3000:3000 portfolio
```

---

## 📈 Performance Optimization

### Image Optimization
```bash
# Install Sharp for image optimization
npm install sharp
```

### Font Loading
- Fonts are preloaded in `layout.tsx`
- Consider adding font-display: swap for faster initial render

### Code Splitting
Next.js handles this automatically. Check bundle size:
```bash
npm install --save-dev @next/bundle-analyzer
```

---

## 🔍 SEO Configuration

### Update Meta Tags
Edit `src/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Prateek Rao - Product Manager Portfolio",
  description: "Your updated description here",
  // ... other meta tags
};
```

### Add Sitemap
Create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com</loc>
    <priority>1.0</priority>
  </url>
  <!-- Add other URLs -->
</urlset>
```

### Add Robots.txt
Create `public/robots.txt`:
```
User-agent: *
Allow: /
Disallow: /api/
Sitemap: https://yourdomain.com/sitemap.xml
```

---

## 📱 Mobile Testing

```bash
# View your site on phone/tablet
npm run dev

# Use this URL from another device:
# http://YOUR_COMPUTER_IP:3000
```

---

## ♿ Accessibility Checklist

- [ ] Test keyboard navigation (Tab through all interactive elements)
- [ ] Test with screen reader (NVDA, JAWS, VoiceOver)
- [ ] Verify color contrast (WCAG AA minimum 4.5:1)
- [ ] Check for alt text on images
- [ ] Verify form labels and ARIA attributes

Run Lighthouse audit:
1. Open DevTools (F12)
2. Click Lighthouse tab
3. Run audit

---

## 🔐 Environment Variables

Create `.env.local` for sensitive data:
```env
# Example (not currently needed)
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

---

## 🚀 Deployment Checklist

- [ ] Updated all personal information
- [ ] Updated all 4 projects with real details
- [ ] Updated work experience
- [ ] Updated certifications
- [ ] Added your resume PDF
- [ ] Updated meta tags and description
- [ ] Tested locally (`npm run dev`)
- [ ] Built successfully (`npm run build`)
- [ ] Tested production build (`npm start`)
- [ ] Verified responsive design
- [ ] Tested on mobile devices
- [ ] Checked accessibility
- [ ] Set up domain
- [ ] Deployed to Vercel/Netlify
- [ ] Configured custom domain
- [ ] Set up Google Analytics (optional)
- [ ] Verified all links work

---

## 🛠 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3001
```

### Build Fails
```bash
# Clear cache
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

### Fonts Not Loading
- Check browser console for 404 errors
- Verify Google Fonts link in `layout.tsx`
- Check network tab for font requests

### Animations Not Working
- Verify Framer Motion is installed: `npm list framer-motion`
- Check browser compatibility (use dev tools)
- Ensure GPU acceleration enabled

---

## 📚 File Reference

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Main page, imports all sections |
| `src/app/layout.tsx` | Root layout, metadata, fonts |
| `src/app/globals.css` | Global styles, CSS variables |
| `src/components/` | React components for each section |
| `src/data/` | Content data (projects, experience, etc) |
| `public/resume.pdf` | Your resume for download |
| `package.json` | Dependencies and scripts |

---

## 💡 Tips for Success

1. **Content is Key**: Your project descriptions are your strongest asset
2. **Keep It Updated**: Update projects and experience regularly
3. **Use Real Examples**: Link to GitHub repos and actual projects
4. **Tell a Story**: Each project should have a clear problem → solution → impact narrative
5. **Mobile First**: Always test on mobile devices
6. **Ask for Feedback**: Have others review your portfolio
7. **Monitor Analytics**: Add Google Analytics to track visits

---

## 📞 Support Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 🎉 You're All Set!

Your portfolio is ready to go. The development server is currently running on `http://localhost:3000`.

### Next Steps:
1. Review and customize the content
2. Add your project details and images
3. Test everything locally
4. Deploy to your chosen hosting platform
5. Share with hiring managers and your network

**Good luck with your job search! 🚀**

---

**Portfolio Version**: 1.0.0  
**Created**: January 28, 2026  
**Last Updated**: January 28, 2026
