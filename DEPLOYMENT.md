# Deployment Guide - Trello Clone

Your app is ready to deploy! Here are the best options:

## 🚀 Option 1: Vercel (Recommended - 5 minutes)

Vercel is made by the Vite creators and is easiest for React apps.

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/trello-clone.git
git push -u origin main
```

### Step 2: Deploy on Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Vercel will auto-detect Vite settings
4. Add Environment Variables:
   - `VITE_SUPABASE_URL`: Your Supabase URL
   - `VITE_SUPABASE_ANON_KEY`: Your Supabase Anon Key
5. Click **Deploy**

Your app will be live! Vercel gives you a free domain like `trello-clone-xxx.vercel.app`

---

## 🌐 Option 2: Netlify (5 minutes)

### Step 1: Build locally
```bash
npm run build
```

### Step 2: Deploy to Netlify
1. Go to https://app.netlify.com
2. Drag & drop the `dist` folder onto the page
3. Or connect your GitHub repo:
   - Click "New site from Git"
   - Select your repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Add env variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY)
4. Click **Deploy**

---

## 🔧 Environment Variables

Make sure you add your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these from your Supabase project:
1. Go to https://supabase.com
2. Click your project
3. Go to Settings → API
4. Copy URL and anon key

---

## ✨ Features Deployed

✅ Guest Mode (no auth needed)
✅ Login & Signup with Supabase
✅ Create/Delete/Edit Boards
✅ Create/Delete/Edit Lists
✅ Create/Delete Cards
✅ Drag & Drop (Cards & Lists)
✅ Filter Cards & Lists
✅ LocalStorage Support (guest mode)

---

## 📝 Post-Deployment Checklist

- [ ] Test login/signup
- [ ] Test create board
- [ ] Test drag & drop
- [ ] Test filters
- [ ] Test guest mode
- [ ] Check browser console for errors (F12)
- [ ] Test on mobile

---

## 🐛 Troubleshooting

**White screen?**
- Hard refresh (Ctrl+Shift+R)
- Check browser console (F12)
- Check if Supabase credentials are correct

**Login not working?**
- Check if Supabase URL and keys are correct
- Check Supabase auth settings
- Use "Continue as Guest" for testing

**Cards/Lists not saving?**
- Guest mode uses localStorage (browser storage)
- Authenticated mode uses Supabase database
- Check browser localStorage (F12 → Application → LocalStorage)

---

## 📞 Support

If you need help:
1. Check Supabase docs: https://supabase.com/docs
2. Check Vite docs: https://vitejs.dev
3. Check React docs: https://react.dev

---

Happy coding! 🎉
