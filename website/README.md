# Pravnya.com Website

Production Next.js implementation for the Pravnya public marketing website.

## Source Of Truth

Primary reference:

- `../docs/website-design-handbook.md`

Supporting references:

- `../../pravnya-docs/docs/00-company/vision.md`
- `../../pravnya-sales/docs/investor-narrative.md`

## Tech Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Phosphor Icons

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Validate

```bash
npm run lint
npm run build
```

## Production TODOs

- Approve final brand, OG, founder, and company-credibility assets.
- Wire the contact form to an approved backend with spam protection.
- Verify the optional GA4 deployment setting and privacy/consent posture.
- Add an official App Store badge only when an iOS production URL exists.
- Complete legal review of Privacy and Terms; add Data Retention or Accessibility pages only if required.
