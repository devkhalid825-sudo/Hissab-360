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

Copy .env.example to .env.local and fill in the actual public destinations before building. Without those URLs, demo buttons and the footer form open the local dashboard preview. Sign-in and the download button require their configured URLs. The email field validates locally. No email is submitted, no account is created and no booking is made by the preview. Footer destinations that have no matching page remain text.

Recommendations use a local activity-to-feature mapping. The website field stays in the browser. The original reference to a third-party AI service is omitted. FAQ answers for the collapsed items are implementation copy and can be edited in FAQ.jsx. Review these before publishing.

The calculator follows the Figma illustration: 26 working days, 60% manual time saved, and 1.5% of monthly sales in estimated stock-loss savings.
