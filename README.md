# Write Your MP — Small Employer Retirement Plan Tax Credit

A web application that helps Canadians write personalized letters to their Member of Parliament in support of the Small Employer Retirement Plan Tax Credit (SERPTC), as proposed in C.D. Howe Institute Commentary No. 704.

## How It Works

1. **User enters their info** — name, title, organization, role type, address, and postal code
2. **MP lookup** — the app uses the postal code to find their federal MP via the [Represent API](https://represent.opennorth.ca)
3. **Letter generation** — Claude generates a personalized letter based on the user's professional context and the SERPTC research
4. **Edit & send** — the user can edit the letter inline, then download as a Word document or email it to their MP

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment variables and add your keys
cp .env.example .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key for letter generation |
| `SENDGRID_API_KEY` | No | SendGrid API key for server-side email sending |
| `SENDGRID_FROM_EMAIL` | No | Verified sender email for SendGrid |
| `SENDGRID_FROM_NAME` | No | Display name for sent emails |

If SendGrid is not configured, the app falls back to opening the user's email client via `mailto:`.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Anthropic Claude API** for AI letter generation
- **Represent API** (Open North) for MP lookup by postal code
- **docx** npm package for Word document generation
- **SendGrid** for server-side email (optional)

## Deployment

This is a standard Next.js app. Deploy to any platform that supports it:

- **Vercel** (recommended): `npx vercel`
- **Netlify**: Use the Next.js adapter
- **Railway / Render**: Deploy as a Node.js app

Set your environment variables in the hosting platform's dashboard.

## Project Structure

```
write-your-mp/
├── app/
│   ├── layout.tsx          # HTML layout with metadata
│   ├── page.tsx            # Main page with step flow
│   ├── globals.css         # Global styles + Tailwind
│   └── api/
│       ├── lookup-mp/      # Postal code → MP lookup
│       ├── generate-letter/# Claude API letter generation
│       ├── download-docx/  # Word document creation
│       └── send-email/     # SendGrid email sending
├── components/
│   ├── HeroSection.tsx     # Top banner
│   ├── StepIndicator.tsx   # Progress dots
│   ├── UserInfoForm.tsx    # Step 1: user details
│   ├── MPConfirmation.tsx  # Step 2: confirm MP
│   ├── LetterEditor.tsx    # Step 3: edit letter
│   └── SuccessView.tsx     # Step 4: done
├── lib/
│   ├── types.ts            # TypeScript types
│   └── policy-context.ts   # SERPTC research context for AI
└── .env.example            # Environment variable template
```
