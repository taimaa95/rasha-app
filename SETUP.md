# Setting Up "Thinking of Rasha" 💗

This guide walks you through deploying the app step by step.
Estimated time: ~25 minutes.

---

## Step 1 — Create a Supabase project (free database)

1. Go to [supabase.com](https://supabase.com) and sign up (free)
2. Click **New project**, name it `rasha-app`, pick a region close to you
3. Wait ~2 minutes for it to set up
4. Go to **SQL Editor** (left sidebar) → paste the entire contents of `supabase/schema.sql` → click **Run**
5. Go to **Project Settings → API** and copy:
   - **Project URL** → this is your `SUPABASE_URL`
   https://eetjnrshroahebuvygjd.supabase.co/rest/v1/
   - **anon / public key** → this is your `SUPABASE_ANON_KEY`
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVldGpucnNocm9haGVidXZ5Z2pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5Mzg5MjYsImV4cCI6MjA5MzUxNDkyNn0.CR1Y7Km6evKnCROWiwU5YD2vQXYIZXWfQwDgTdEftRE
   - **service_role key** → save this for Step 3 (keep it secret!)
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVldGpucnNocm9haGVidXZ5Z2pkIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzkzODkyNiwiZXhwIjoyMDkzNTE0OTI2fQ.cBFlL2dZdU5D9vWm3WFmOgvwOWTdI53mf7VCm53VI0Y

---

## Step 2 — Generate VAPID keys (for push notifications)

VAPID keys are what allow your app to send push notifications.

1. Open a terminal and run:
   ```
   npx web-push generate-vapid-keys
   ```
2. You'll get a **Public Key** and **Private Key** — save both somewhere safe

Public Key:
BBfZ44in-T7GLJ8ToyTxpw5_1RAzs-rRmx7qjj_s_z6b3XclO_uAQ06Y2_W-NpRd14rJ1XZzIKnC5Hbzm2Z_KDY

Private Key:
f35EV_f9L58sZSeGf13XKKdjxMP9YFTho2-5cJln4ks

---

## Step 3 — Deploy the Supabase Edge Function

1. Install the Supabase CLI:
   ```
   npm install -g supabase
   ```
2. In your terminal, navigate to the `rasha-app` folder:
   ```
   cd rasha-app
   supabase login
   supabase link --project-ref https://eetjnrshroahebuvygjd.supabase.co
   ```
   (Your project ID is the part of your Supabase URL between `https://` and `.supabase.co`)

3. Set the secrets the function needs:
   ```
   supabase secrets set VAPID_PUBLIC_KEY=BBfZ44in-T7GLJ8ToyTxpw5_1RAzs-rRmx7qjj_s_z6b3XclO_uAQ06Y2_W-NpRd14rJ1XZzIKnC5Hbzm2Z_KDY
   supabase secrets set VAPID_PRIVATE_KEY=f35EV_f9L58sZSeGf13XKKdjxMP9YFTho2-5cJln4ks
   supabase secrets set VAPID_SUBJECT=mailto:taimaakb@gmail.com
   ```

4. Deploy the function:
   ```
   supabase functions deploy send-push
   ```

---

## Step 4 — Set up the React app locally

1. Make sure you have Node.js installed (download from nodejs.org if not)
2. In the `rasha-app` folder:
   ```
   cp .env.example .env.local
   ```
3. Open `.env.local` in any text editor and fill in:
   - `REACT_APP_SUPABASE_URL` → your Supabase project URL
   - `REACT_APP_SUPABASE_ANON_KEY` → your anon key
   - `REACT_APP_VAPID_PUBLIC_KEY` → your VAPID public key

4. Install dependencies and run:
   ```
   npm install
   npm start
   ```
   The app should open at http://localhost:3000 — test it!

---

## Step 5 — Deploy to Vercel (free hosting)

1. Go to [vercel.com](https://vercel.com) and sign up (free, use GitHub login)
2. Push your `rasha-app` folder to a new GitHub repo:
   ```
   git init
   git add .
   git commit -m "Rasha app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/rasha-app.git
   git push -u origin main
   ```
3. In Vercel, click **New Project** → import your GitHub repo
4. Before deploying, click **Environment Variables** and add the same three from your `.env.local`:
   - `REACT_APP_SUPABASE_URL`
   - `REACT_APP_SUPABASE_ANON_KEY`
   - `REACT_APP_VAPID_PUBLIC_KEY`
5. Click **Deploy** — in ~2 minutes you'll get a live URL like `rasha-app.vercel.app`!

---

## Step 6 — Rasha enables notifications on her phone

1. Send her the Vercel URL
2. She opens it in **Safari** (iPhone) or **Chrome** (Android)
3. She taps **"Are you Rasha? Tap here →"**
4. Taps **"enable notifications"** and allows when prompted
5. On iPhone: tap the Share button → **"Add to Home Screen"** to install it as an app

Now whenever anyone taps the heart or leaves a note, she gets a notification! 💗

---

## Sharing with family

Just send everyone the Vercel URL — that's it! They open it on any device, tap the heart, or leave a note. No app download needed for them.

---

## Troubleshooting

**Notifications not working on iPhone?**
Safari on iOS requires the user to "Add to Home Screen" first before push notifications work.

**Build errors?**
Make sure your `.env.local` file has all three variables filled in correctly.

**Edge function errors?**
Check the Supabase dashboard → Edge Functions → Logs for details.
