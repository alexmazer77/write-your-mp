# Deploy to Render (Free — No Credit Card Required)

## Prerequisites

- A **Render** account: https://render.com (sign up with email or GitHub)
- A **GitHub** or **GitLab** account (Render deploys from a Git repo)
- Your **Anthropic API key**

## Option A: Deploy via GitHub (Recommended)

### 1. Push the code to a GitHub repo

If you don't have Git set up yet:

```bash
cd write-your-mp
git init
git add .
git commit -m "Initial commit"
```

Create a repo on GitHub (https://github.com/new), then:

```bash
git remote add origin https://github.com/YOUR_USERNAME/write-your-mp.git
git branch -M main
git push -u origin main
```

### 2. Create a Web Service on Render

1. Go to https://dashboard.render.com
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account if prompted
4. Select the **write-your-mp** repository
5. Configure the service:
   - **Name:** `write-your-mp`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm run start`
   - **Plan:** **Free**

### 3. Add Environment Variables

On the same setup page (or under Environment → Environment Variables after creation):

| Key | Value |
|-----|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-your-key-here` |
| `NODE_ENV` | `production` |

Optional (for direct email sending to MPs):

| Key | Value |
|-----|-------|
| `SENDGRID_API_KEY` | `SG.your-key-here` |
| `SENDGRID_FROM_EMAIL` | `noreply@yourdomain.com` |
| `SENDGRID_FROM_NAME` | `Retirement Plan Tax Credit Campaign` |

### 4. Click "Create Web Service"

Render will:
- Clone your repo
- Run `npm install && npm run build`
- Start the server on the assigned port
- Give you a public URL like `https://write-your-mp.onrender.com`

Build takes about 2-3 minutes the first time.

---

## Option B: One-Click Deploy with render.yaml

The project includes a `render.yaml` file. You can use Render's Blueprint feature:

1. Push the code to GitHub (see step 1 above)
2. Go to https://dashboard.render.com/blueprints
3. Click **"New Blueprint Instance"**
4. Select your repo
5. Render reads the `render.yaml` and auto-configures everything
6. Fill in the `ANTHROPIC_API_KEY` when prompted
7. Click **"Apply"**

---

## After Deployment

- **Visit your URL** to verify the form loads
- **Test MP lookup** — enter a Canadian postal code (e.g., `M5V 2T6`)
- **Test letter generation** — this requires your `ANTHROPIC_API_KEY` to be set
- **Email sending** — without SendGrid, the app opens the user's email client via `mailto:`

## Updating

Push changes to your GitHub repo:

```bash
git add .
git commit -m "Update"
git push
```

Render auto-deploys on every push to `main`.

## Free Tier Notes

- The free plan gives you **750 hours/month** of runtime
- The service **spins down after 15 minutes of inactivity**
- First request after idle takes **~30 seconds** to wake up (subsequent requests are instant)
- If you need it always-on, the Starter plan is $7/month
- No credit card required for the free tier

## Custom Domain

1. In Render dashboard → your service → **Settings** → **Custom Domains**
2. Click **"Add Custom Domain"**
3. Add a CNAME record at your DNS provider pointing to `write-your-mp.onrender.com`
4. Render provides free SSL automatically
