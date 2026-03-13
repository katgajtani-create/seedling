# 🌱 Seedling — Sobriety Support App

A warm, private, AI-powered sobriety companion. Built with HTML/CSS/JS + Vercel serverless functions + the Anthropic API.

---

## What's included 

```
seedling/
├── public/
│   ├── index.html      ← The full app UI
│   ├── app.js          ← All app logic (onboarding, chat, library, location)
│   ├── manifest.json   ← PWA manifest (makes it installable on phones)
│   └── sw.js           ← Service worker (enables offline support)
├── api/
│   ├── chat.js         ← Serverless function: proxies chat to Anthropic
│   └── why.js          ← Serverless function: AI-generates the "Why" statement
├── vercel.json         ← Vercel deployment config
└── README.md           ← This file
```

---

## ⚡ Deploy to Vercel in 10 minutes

### Step 1 — Get a free Vercel account
Go to **vercel.com** and sign up with GitHub (free).

### Step 2 — Get your Anthropic API key
1. Go to **console.anthropic.com**
2. Create an account and go to API Keys
3. Click "Create Key" and copy it — you'll need it in Step 4

### Step 3 — Upload your project
**Option A — GitHub (recommended)**
1. Create a free account at **github.com**
2. Create a new repository called `seedling`
3. Upload all these files (drag and drop in the GitHub web interface)
4. In Vercel, click "Add New Project" → Import your GitHub repo

**Option B — Vercel CLI (faster)**
1. Install Node.js from **nodejs.org**
2. Open Terminal (Mac) or Command Prompt (Windows)
3. Run: `npm install -g vercel`
4. Navigate to this folder: `cd path/to/seedling`
5. Run: `vercel` and follow the prompts

### Step 4 — Add your API key
1. In your Vercel project dashboard, go to **Settings → Environment Variables**
2. Add a new variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: `sk-ant-...` (your key from Step 2)
3. Click Save
4. Go to **Deployments** and click **Redeploy**

### Step 5 — Your app is live! 🎉
Vercel gives you a URL like `https://seedling-abc123.vercel.app`

Share it with anyone — it works on any phone browser.

---

## 📱 Make it installable on iPhone (PWA)

No App Store needed for this step:
1. Open your Vercel URL in **Safari** on iPhone
2. Tap the **Share** button (box with arrow)
3. Tap **"Add to Home Screen"**
4. Tap **Add**

It now lives on the home screen like a native app, with the Seedling icon.

---

## 🏪 App Store (optional — advanced)

To publish on Apple's App Store, you'll need:
- **Apple Developer account** — $99/year at developer.apple.com
- **A Mac** with Xcode installed (free from Mac App Store)
- **Capacitor** to wrap your web app into a native iOS app

### Quick Capacitor setup
```bash
# Install dependencies
npm install -g @capacitor/cli
npm init -y
npm install @capacitor/core @capacitor/ios

# Initialize Capacitor
npx cap init Seedling com.yourname.seedling

# Copy your web files
mkdir www
cp -r public/* www/

# Add iOS
npx cap add ios

# Open in Xcode
npx cap open ios
```

In Xcode: select your team, set a bundle ID, connect your iPhone, click ▶ Run.
Then use **Product → Archive** to submit to App Store Connect.

### App Store review notes for health apps
Apple reviews health/addiction apps carefully. Make sure your App Store listing:
- Does NOT make medical claims
- States clearly the app uses AI
- Links to a Privacy Policy (required)

---

## 🔒 Privacy & compliance notes

- **No user data is stored on the server** — profile data is saved in the user's browser localStorage only
- **Chat history** is held in memory only and lost when the browser tab closes
- **API calls** go through your serverless function — the Anthropic API key is never exposed to the browser
- For full HIPAA compliance in a production app, you would add: end-to-end encrypted database (e.g. Supabase with RLS), proper auth (e.g. Clerk or Auth0), and a signed BAA with your infrastructure providers

---

## 🛠 Customization

### Change the app name
Search and replace `Seedling` in `index.html` and `manifest.json`

### Change the AI's personality
Edit the system prompt in `api/chat.js` — the `system` parameter controls Sage's entire behavior

### Add more coping strategies
Add entries to the `STRATEGIES` array in `public/app.js` — follow the same structure

### Add more countries to crisis resources
Add entries to the `CRISIS_DB` object in `public/app.js` and map locales in `LOCALE_MAP`

### Change the color scheme
All colors are CSS variables at the top of `index.html` in the `:root` block

---

## 💰 Cost estimate

| Service | Free tier | Paid |
|---|---|---|
| Vercel hosting | 100GB bandwidth/mo free | $20/mo Pro |
| Anthropic API | Pay per use | ~$0.003 per chat message |
| Domain name | — | ~$12/year |

For a small user base (< 1,000 users), monthly cost is typically **under $5**.

---

## 📞 Support resources used in this app

All crisis resources are sourced from official government and non-profit organizations. They are regularly updated. If you find an outdated number, please update `CRISIS_DB` in `app.js`.

---

Built with care. For anyone on a recovery journey — you've already done the hardest part by showing up. 🌱
