# 🚀 QUICK START - Prateek Rao Portfolio

## ✅ Your portfolio is READY!

The development server is currently running at: **http://localhost:3000**

---

## 📋 IMMEDIATE TO-DO (Next 30 minutes)

### 1. Review Your Site
- [ ] Open `http://localhost:3000` in your browser
- [ ] Scroll through all sections
- [ ] Check mobile view (DevTools)
- [ ] Verify all links work

### 2. Update Core Information
Edit these files with YOUR information:

**File 1**: `src/data/personal.ts`
```
- name: Your name
- email: Your email
- linkedin: Your LinkedIn URL
- github: Your GitHub URL
- phone: Your phone
```

**File 2**: `src/data/projects.ts`
```
- Update all 4 projects
- Add your real project details
- Update skills and metrics
- Add your GitHub links
```

**File 3**: `src/data/experience.ts`
```
- Update work history (keep Uolo.com, update GoPaisa)
- Update achievements and highlights
- Update skills per role
```

**File 4**: `src/data/credentials.ts`
```
- Update your certifications
- Update issuer dates
- Add credential links
```

### 3. Add Your Resume
- [ ] Replace `public/resume.pdf` with your actual resume

### 4. Update Page Title
Edit `src/app/layout.tsx`:
- Update metadata title and description

---

## 🎨 CUSTOMIZATION (Next 1-2 hours)

### Colors (Optional)
Edit `src/app/globals.css` - Change colors in `:root`:
```css
--primary-light: #6B9AC4;     /* Your primary color */
--accent: #2C5F8D;             /* Your accent color */
```

### Add Project Images (Important)
1. Create folder: `public/projects/`
2. Add images:
   - `gullak.png`
   - `ai-coach.png`
   - `wealth-tech.png`
   - `lead-scoring.png`
3. Update image paths in `src/data/projects.ts`

### Update Links
- [ ] LinkedIn URL
- [ ] GitHub URL
- [ ] Email address
- [ ] Credly badge link
- [ ] All project links

---

## 🚀 DEPLOYMENT (Next 2-4 hours)

### Option 1: Vercel (Easiest) ⭐ Recommended

```bash
# 1. Push to GitHub first
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main

# 2. Deploy to Vercel
npm install -g vercel
vercel

# 3. Follow prompts and deploy!
```

Then:
- Go to vercel.com dashboard
- Add your custom domain in Settings → Domains
- Follow DNS setup instructions

### Option 2: Netlify

```bash
# Build first
npm run build

# Deploy
npm install -g netlify-cli
netlify deploy --prod --dir=.next
```

### Option 3: Your Own Server

```bash
npm run build
npm start

# Keep running with PM2 or similar
npm install -g pm2
pm2 start npm --name portfolio -- start
```

---

## ✅ PRE-DEPLOYMENT CHECKLIST

- [ ] All text updated (name, email, experience)
- [ ] All 4 projects customized
- [ ] Resume PDF added
- [ ] Project images added
- [ ] Links verified (LinkedIn, GitHub, projects)
- [ ] No broken links
- [ ] Mobile view tested
- [ ] Build succeeds: `npm run build`
- [ ] No console errors: `npm run dev`
- [ ] Checked on phone/tablet

---

## 📞 AFTER DEPLOYMENT

### Share Your Portfolio
- [ ] LinkedIn - Share the link
- [ ] Email to recruiters
- [ ] Add to your resume
- [ ] LinkedIn about section
- [ ] GitHub profile

### Analytics (Optional)
Add Google Analytics to track visitors:
1. Get Google Analytics ID
2. Add to `src/app/layout.tsx`
3. Track which sections get viewed

---

## 🆘 QUICK TROUBLESHOOTING

**Server won't start?**
```bash
npm run dev
```

**Changes not showing?**
1. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
2. Clear browser cache

**Build fails?**
```bash
rm -rf .next
npm run build
```

**Git issues?**
```bash
git status
git add .
git commit -m "message"
```

---

## 📁 IMPORTANT FILES TO KNOW

| File | What to Change |
|------|-----------------|
| `src/data/personal.ts` | Your name, email, links |
| `src/data/projects.ts` | Your 4 projects |
| `src/data/experience.ts` | Your work history |
| `src/data/credentials.ts` | Your certifications |
| `src/app/layout.tsx` | Page title, meta tags |
| `public/resume.pdf` | Your resume |

---

## 🎯 TYPICAL TIMELINE

- **Today**: Update content (1-2 hours)
- **Tomorrow**: Add images and verify (1 hour)
- **This Week**: Deploy and go live (1-2 hours)
- **This Month**: Share and start job search! 🎉

---

## 💡 HELPFUL COMMANDS

```bash
# Start developing
npm run dev

# Check for errors
npm run lint

# Build for production
npm run build

# Run production version
npm start

# Update packages
npm update

# Check security issues
npm audit
```

---

## 🔗 USEFUL LINKS

- **Vercel Dashboard**: https://vercel.com
- **Next.js Docs**: https://nextjs.org/docs
- **Your Site (Local)**: http://localhost:3000

---

## ✨ YOU'RE ALL SET!

Your professional portfolio is ready. Now:

1. **Customize** your content (1-2 hours)
2. **Deploy** to production (1-2 hours)
3. **Share** with your network
4. **Start interviews!** 🚀

**Remember**: A great portfolio is 50% design, 50% content. Make sure your projects tell a compelling story!

---

**Need detailed help?** Check `SETUP_GUIDE.md`

**Questions about what was built?** Check `PROJECT_COMPLETION.md`

**General info?** Check `README.md`

---

Happy building! You've got this! 💪
