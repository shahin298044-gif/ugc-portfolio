# 🎬 UGC Creator Portfolio — Beginner Guide

A Professional Dynamic Portfolio built with Next.js + Vercel, ready for an international audience.

---

## 📁 Project Structure

```
ugc-portfolio/
├── public/
│   ├── images/          ← Your photos go here (profile, work posters)
│   └── works/           ← Your video files go here (work1.mp4, work2.mp4...)
├── src/
│   ├── app/
│   │   ├── page.js      ← Full Portfolio design (Hero, Works, Contact)
│   │   ├── layout.js
│   │   └── globals.css  ← Colors and styling
│   └── data/
│       └── portfolio.js ← ⭐ Most important file! Change your name, WhatsApp, Email here
└── package.json
```

---

## ✏️ Step 1: Update Your Information (Easiest!)

Open `src/data/portfolio.js`. Just change the text here and the whole site updates:

```javascript
name: "Your Name",              // ← Your real name
whatsapp: "8801700000000",      // ← Your WhatsApp number (starts with 880)
email: "hello@yourname.com",    // ← Your Email
location: "Bangladesh",         // ← Your location
```

---

## 🎥 Step 2: Add Your Work Files

1. Put your video files in `public/works/`
   - Example: `work1.mp4`, `work2.mp4`
2. Put your poster/thumbnail images in `public/images/`
   - Example: `work1.jpg`
3. In `src/data/portfolio.js`, add to the `works` section:

```javascript
{
  id: 1,
  title: "Skincare Product Ad",   // ← Work name
  category: "Beauty",             // ← Category (for filter)
  type: "video",                  // ← video or image
  src: "/works/work1.mp4",        // ← Your file name
  poster: "/images/work1.jpg",    // ← Thumbnail
  description: "30 second ad"     // ← Short description
}
```

> 💡 **Tip:** If a video file is large (100MB+), upload it to YouTube (Unlisted) or Google Drive and use that link instead, or compress it first (https://www.freeconvert.com/video-compressor).

---

## 💻 Step 3: Run Locally on Your Computer

1. Install Node.js: https://nodejs.org (LTS Version)
2. In your terminal:
   ```bash
   cd ugc-portfolio
   npm install        # First time — takes a moment
   npm run dev        # Server starts
   ```
3. Open your browser: http://localhost:3000

If everything looks good, continue to the next step!

---

## 🚀 Step 4: Go Live on Vercel (FREE!)

### Option A: Using GitHub (Recommended — Best)

1. Create an account at https://github.com (free)
2. Upload this project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "My UGC Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/ugc-portfolio.git
   git push -u origin main
   ```
   *(Replace `YOUR-USERNAME` with your actual GitHub username)*
3. Go to https://vercel.com → **"Sign up with GitHub"**
4. **"Add New Project"** → Select your repository
5. Framework Preset: **Next.js** (auto-detected)
6. Click **"Deploy"** — your site is live in ~2 minutes! 🎉

Your site will be at: `https://ugc-portfolio.vercel.app`

### Option B: Using Vercel CLI (Without GitHub)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts to deploy

---

## 🔄 Step 5: Want to Change Something Later?

1. Edit the file(s)
2. Push to GitHub:
   ```bash
   git add .
   git commit -m "Update"
   git push
   ```
3. Vercel **automatically** deploys the new version within ~1 minute! ✨

---

## ❓ Common Problems

| Problem | Solution |
|---------|----------|
| Video not showing | Check that the file name matches `src` in `portfolio.js` |
| Image not showing | Make sure the file exists in `public/images/` |
| WhatsApp link not working | Make sure the number starts with `880` and has no `+` sign |
| Build error | Run `npm run build` to see the error, then fix it |
| Site loads slowly | Keep videos under 25MB |

---

## 📞 Need Help?

Stuck at any step? Send me a **screenshot or error message** in this chat and I'll help you! 💪

**Good luck! Your international portfolio is ready to go live! 🌍🚀**
