# Hissab 360

A responsive Next.js App Router implementation of the 3840 × 20441 Website frame in Hissab360_Branding Design.fig. The illustrations are exported from its dashboard, mobile dashboard, inventory, logo and icon layers. Public assets and fonts are served locally.

## Run

Use Node 22 LTS or later. From this directory run:

    npm ci
    npm run dev

Create a production build with npm run build, then run npm start to serve the website.

## Edit

src/app/page.jsx sets section order. Components live in src/components. Content arrays live in src/content.json. Layout, card grids, navigation and responsive rules live in src/app/globals.css. Desktop frame measurements and card styling are in src/app/desktop.css. Artwork is in public/assets, including the original card outlines and decorations in public/assets/frames.

## Product integrations

The site reads live data from the Hissab 360 API (default https://api.hisaab360.com). Copy .env.example to .env.local, check the values, then build. NEXT_PUBLIC_* values are compiled into the site, so rebuild after changing them.

| Variable | Purpose |
| --- | --- |
| NEXT_PUBLIC_API_URL | Backend base URL (https://api.hisaab360.com). Also added to the Content-Security-Policy. |
| NEXT_PUBLIC_APP_URL | Web app (sign in / sign up). |
| NEXT_PUBLIC_SIGN_IN_URL, NEXT_PUBLIC_SIGNUP_URL | Optional overrides for the sign-in and sign-up links. |
| NEXT_PUBLIC_TURNSTILE_SITE_KEY | Cloudflare Turnstile site key for the contact form. |
| NEXT_PUBLIC_DEMO_URL | Optional booking link for "Book a Demo". Defaults to /contact?topic=demo. |

What is live:

- Pricing: GET /api/v1/public/plans. The prices, features, "popular" flag and limits the admin sets in the admin panel appear on the site. The design has three cards: the free (or cheapest) plan, the plan marked popular, and the most expensive plan. If the API cannot be reached, the copy in content.json is shown.
- Downloads: "Download Free", "Mobile App" and links to /#download open a chooser for Windows and Android. Each button points at /api/v1/public/downloads/{windows|android}/latest, which redirects to the newest published stable release, so the site never needs a new build for a new version. A platform with no published release shows "Coming soon".
- Contact: /contact posts to /api/v1/public/contact. Messages are saved for the admin panel (GET /api/v1/admin/contact-messages), raise an admin notification and are e-mailed to the support inbox.
- Support e-mail, WhatsApp, trial length and the number of business types come from the API.
- Data refreshes every 60 seconds and when the tab becomes visible again, so admin changes show without a redeploy.
- Hero and inventory images are real screenshots of the Hissab 360 app (public/assets/screens).

### Backend settings (api.hisaab360.com .env)

| Variable | Purpose |
| --- | --- |
| TURNSTILE_SECRET_KEY | Turnstile secret key. Required in production; the contact form is refused without it. |
| TURNSTILE_EXPECTED_HOSTNAME | Optional, e.g. hisaab360.com. Rejects tokens issued for another hostname. |
| PUBLIC_SITE_ORIGINS | Comma-separated origins allowed to post the contact form. Default: https://hisaab360.com,https://www.hisaab360.com |
| CONTACT_TO_EMAIL | Inbox for enquiries. Defaults to the support e-mail in platform settings. |

### Cloudflare Turnstile

1. In the Cloudflare dashboard open Turnstile and add a widget for your site's hostname (Managed mode).
2. Put the site key in NEXT_PUBLIC_TURNSTILE_SITE_KEY here, and the secret key in TURNSTILE_SECRET_KEY on the backend.
3. Rebuild the site and restart the backend.

Contact form protection: Turnstile verified on the server, honeypot field, origin allow-list, validation on both sides, 20 KB body limit, 5 messages per 15 minutes per IP and 10 per day per e-mail, HTML-escaped e-mails. next.config.mjs adds security headers (CSP, HSTS, frame denial, nosniff, referrer and permissions policies).

Recommendations use a local activity-to-feature mapping. The website field stays in the browser. The original reference to a third-party AI service is omitted. FAQ answers for the collapsed items are implementation copy and can be edited in FAQ.jsx. Review these before publishing.

The calculator follows the Figma illustration: 26 working days, 60% manual time saved, and 1.5% of monthly sales in estimated stock-loss savings.
