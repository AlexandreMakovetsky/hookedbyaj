Optimized site artwork lives here. Files in this directory are served publicly,
so keep them compressed for production.

Current served assets are WebP exports used by the matching components:

- `logo.webp` - "Hooked by AJ" lockup -> `src/components/Logo.tsx`
- `logo-halftone.webp` - background logo texture -> `src/components/BackgroundDecor.tsx`
- `hero-headline.webp` and `tagline-brush.webp` -> `src/components/Hero.tsx`
- `hero-characters.webp` - composed hero character scene -> `src/components/HeroArt.tsx`
- `feature-strip.webp` -> `src/components/FeatureStrip.tsx`

Original PNG exports are archived outside `public` in
`source-assets/images-originals/` so they are not shipped as static assets.
Previous separated hero layers are archived in `source-assets/images-separated-hero/`.
`footer-banner.webp` is currently unused while the launch page uses the simpler footer.
