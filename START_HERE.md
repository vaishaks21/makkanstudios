# Makkan Studios website

React + TypeScript source, including all website assets and the latest EYES WIDE poster gallery.

## Run locally

Use Node.js 22.13 or newer and pnpm (the version is specified in package.json).

```sh
pnpm install
pnpm dev
```

Open the local URL printed by the development server.

## Production build

```sh
pnpm build
```

## Main files

- app/page.tsx: homepage and responsive mobile layout
- app/ExactDesktop.tsx: desktop Figma layout
- app/design-data.json: original measured positions
- app/globals.css: styling and responsive breakpoints
- app/posters/page.tsx: EYES WIDE gallery
- app/work/page.tsx: additional portfolio gallery
- public/assets and public/design: images, videos, original text outlines and font subsets

This project uses React with the Vinext App Router and Vite. Desktop lettering is supplied as SVG outlines for fidelity to the Figma file. Mobile copy uses the included font subsets.

Dependencies, generated builds, caches, and Git history are excluded from this ZIP. The live website is unchanged.

## Motion update

app/MotionEffects.tsx adds scroll reveals and reading progress. globals.css includes mascot motion, poster hover effects, and reduced-motion support. The EYES WIDE viewer supports Previous/Next buttons and left/right arrow keys. No additional animation dependencies are required.
