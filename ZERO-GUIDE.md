# 🚀 Zero থেকে Live — Complete Beginner Guide

তোমার Portfolio এখন English-এ Ready! Location: Bangladesh
এই Guide পড়লেই তুমি নিজে Video Add করতে পারবে আর Portfolio Live করতে পারবে।

---

## PART 1: Video কিভাবে Add করবে?

### Method 1: আমাকে দিয়ে করাও (সবচেয়ে সহজ — Recommended)

1. এই Chat-এ 📎 Attachment বাটনে ক্লিক করো
2. তোমার Video ফাইল সিলেক্ট করো (একবারে ২-৩টা)
3. সাথে লেখো:
   ```
   Title: Skincare Product Ad
   Category: Beauty
   ```
4. আমি ফাইলটা Portfolio-তে বসিয়ে দিবো ✅

### Method 2: নিজে করো (নিজের কম্পিউটারে)

1. তোমার Video ফাইলটা কপি করো
2. `ugc-portfolio/public/works/` ফোল্ডারে Paste করো
   - নাম দাও: `work1.mp4`, `work2.mp4` (সহজ নাম দিও, বাংলা নাম দিও না!)
3. Thumbnail ছবি থাকলে `public/images/`-এ রাখো (`work1.jpg`)
4. `src/data/portfolio.js` ফাইল খোলো → works সেকশনে:
   ```javascript
   {
     id: 1,
     title: "তোমার Video-র নাম",
     category: "Beauty",
     type: "video",
     src: "/works/work1.mp4",      // ← তোমার ফাইলের নাম
     poster: "/images/work1.jpg",  // ← Thumbnail
     description: "এক লাইনের বর্ণনা"
   }
   ```
5. সেভ করো → ব্রাউজারে Refresh দিলেই Video দেখাবে! 🎬

### ⚠️ Video Size Warning
- 25MB-এর কম: সরাসরি Portfolio-তে রাখতে পারো ✅
- 25MB-এর বেশি: YouTube-এ Unlisted আপলোড করে লিংক দাও, আমি Embed করে দিবো
- Video Compress করতে চাইলে: https://www.freeconvert.com/video-compressor (ফ্রি)

---

## PART 2: Portfolio Live করো (Vercel) — Zero থেকে

### Step 0: যা যা লাগবে
- [ ] Gmail অ্যাকাউন্ট
- [ ] ইন্টারনেট কানেকশন
- [ ] ১০ মিনিট সময়

### Step 1: GitHub অ্যাকাউন্ট খোলো (ফ্রি)
1. https://github.com-এ যাও
2. "Sign up" → Gmail দিয়ে অ্যাকাউন্ট খোলো
3. Username দাও (যেমন: `mdshahinali`) — এটা পরে কাজে লাগবে

### Step 2: Node.js ইনস্টল করো
1. https://nodejs.org-এ যাও
2. **LTS** Version ডাউনলোড করে ইনস্টল করো (Next বাটন চাপলেই হবে)
3. ইনস্টল শেষ হলে Terminal খোলো (Windows: `Win+R` → `cmd` → Enter)
4. চেক করো:
   ```bash
   node -v
   npm -v
   ```
   দুটোই Version দেখালে ঠিক আছে ✅

### Step 3: Project-টা GitHub-এ Upload করো
1. GitHub-এ যাও → **+** (উপরে ডানদিকে) → **New repository**
2. Name দাও: `ugc-portfolio`
3. **Public** সিলেক্ট করো → **Create repository**
4. তোমার কম্পিউটারে Terminal খুলে:
   ```bash
   cd ugc-portfolio
   git init
   git add .
   git commit -m "My UGC Portfolio"
   git branch -M main
   git remote add origin https://github.com/TOMAR-USERNAME/ugc-portfolio.git
   git push -u origin main
   ```
   *(TOMAR-USERNAME-এর জায়গায় তোমার GitHub Username দিও)*
5. GitHub-এ Refresh দিলে তোমার ফাইলগুলো দেখাবে ✅

### Step 4: Vercel-এ Deploy করো (সবচেয়ে Important!)
1. https://vercel.com-এ যাও
2. **"Sign up with GitHub"** বাটনে ক্লিক করো → GitHub দিয়ে লগইন
3. Dashboard-এ **"Add New..."** → **"Project"**
4. তোমার Repository `ugc-portfolio` সিলেক্ট করো
5. Framework Preset: **Next.js** (অটো-সিলেক্ট হবে, কিছু বদলাবে না)
6. **"Deploy"** বাটনে ক্লিক করো
7. ১-২ মিনিট অপেক্ষা করো... 🎉 **DONE!**

তোমার Live লিংক হবে:
```
https://ugc-portfolio.vercel.app
```
*(নামটা তোমার Repository নাম অনুযায়ী হতে পারে)*

### Step 5: লিংকটা সুন্দর করো (Optional)
1. Vercel Dashboard → তোমার Project → **Settings** → **Domains**
2. Custom Domain যোগ করতে পারো (যেমন: `mdshahinali.vercel.app`)
3. অথবা নিজের ডোমেইন কিনে (যেমন: `mdshahinali.com`) যুক্ত করতে পারো

---

## PART 3: পরে কিছু বদলাতে চাইলে?

### Video Add করতে চাইলে:
1. Video ফাইল `public/works/`-এ রাখো
2. `portfolio.js`-এ নতুন Entry যোগ করো
3. নিচের কমান্ডগুলো চালাও:
   ```bash
   git add .
   git commit -m "Add new video"
   git push
   ```
4. Vercel **অটোমেটিক** ১ মিনিটে নতুন Version Live করে দিবে! ✨

### নাম/নম্বর বদলাতে চাইলে:
1. `src/data/portfolio.js` ফাইল বদলাও
2. `git add .` → `git commit` → `git push`
3. ব্যাস! Live সাইট আপডেট হয়ে যাবে

---

## ❓ সমস্যা হলে?

| সমস্যা | সমাধান |
|--------|--------|
| `git` কমান্ড কাজ করছে না | https://git-scm.com থেকে Git ইনস্টল করো |
| `npm install` Error | Node.js আবার ইনস্টল করো, Terminal Restart দাও |
| Video দেখাচ্ছে না | ফাইলের নাম আর `portfolio.js`-এর `src` মিলিয়ে দেখো |
| Deploy Fail | Vercel-এ Error মেসেজ দেখো, স্ক্রিনশট আমাকে পাঠাও |
| Site ধীরে লোড হচ্ছে | Video Size কমাও (25MB-এর কম রাখো) |

---

## 📞 আটকে গেলে?

যেকোনো Step-এ সমস্যা হলে:
1. স্ক্রিনশট নাও
2. এই Chat-এ পাঠাও
3. আমি Step-by-Step সাহায্য করবো 💪

**Good Luck! তোমার International Portfolio Live করার সময় এসেছে! 🌍🚀**
