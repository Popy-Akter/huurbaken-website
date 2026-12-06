# Huurbaken — bilingual property acquisition website

A responsive Dutch/English concept website for a fictional German property acquisition company. Built with Next.js 14, React, TypeScript, Tailwind CSS and Lucide icons.

## Brand identity
- Primary ink: `#172C2B`
- Moss green: `#526B5B`
- Warm sand: `#F4F1E9`
- Clay accent: `#C77C55`
- Background: `#FAF9F5`
- Fonts: Manrope (headings/brand) and DM Sans (body); loaded from Google Fonts with system fallbacks.
- Logo: `public/logo.svg`
- Favicon: `public/favicon.svg`

## Run locally
1. Install Node.js 20 LTS.
2. In this folder run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the GitHub repository at https://vercel.com/new.
3. Keep the default Next.js build settings and deploy.
4. Add your production domain after deployment if available.

## Lead form setup
The form posts to `/api/leads`. To deliver enquiries by email, configure these environment variables in Vercel (and locally in `.env.local`):
- `RESEND_API_KEY` — API key from Resend
- `LEAD_EMAIL_TO` — verified recipient inbox
- `RESEND_FROM_EMAIL` — sender address verified in Resend

Without these values, the API intentionally returns a clear configuration error rather than pretending to save an enquiry. Do not commit secret keys to GitHub. Before a real production launch, confirm the actual recipient and sender domain with the company.

## Notes
- The language switch changes all page copy between Dutch and English.
- Images are remotely loaded from Unsplash and require internet access.
- This is an original fictional brand concept created for the Huurbaken challenge.
- Check all links, mobile layouts and the production form behaviour before submission.
