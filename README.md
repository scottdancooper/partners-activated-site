# partnersactivated.com

Astro static site for Partners Activated (partner marketing and activation), hosted on Vercel. Built the same way as scottdanielcooper.io.

## Run locally

```sh
npm install
npm run dev
```

## Structure

- `src/pages/` one file per page: Home, How we work, Partner scorecard (4C self-assessment), AI toolkit (demo), Insights, About, Contact, Privacy, 404
- `src/content/insights/` partner marketing articles (Markdown), moved from scottdanielcooper.io in December 2026
- `src/styles/global.css` brand tokens ("Ice and Sunshine") and shared styles
- `src/data/` site settings, pains, services, sprint weeks and testimonials. Search for `TODO` for content still to confirm.
- `api/contact.js` Vercel function that emails contact form messages via Resend
- `public/llms.txt` plain summary for AI tools; sitemap is generated at build

## Environment variables (set in Vercel, never commit)

| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO` | Inbox that receives enquiries |
| `CONTACT_FROM` | Optional sender, defaults to `website@partnersactivated.com` (verify the domain in Resend) |

## Brand rules

Archivo ExtraBold headlines in sentence case, Inter body. Ice Tint ground, White sections, Midnight text, Ice for callouts and the closing CTA, Sunshine for the primary button, active nodes and highlight bars only (never text on light, never a whole section), Steel for eyebrows and link underlines. One Sunshine button per screen. Midnight only for the footer. "We" voice, Australian English, no em dashes. No Hockey Stick Advisory name, colours or imagery.
