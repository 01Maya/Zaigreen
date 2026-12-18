# Zaigreen

Gardening & landscape-design marketing site — a Next.js (App Router) + Tailwind CSS port of `zaigreen-preview.html`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Requires Node 18.18+ (Node 20+ recommended). Fonts (DM Sans, Manrope) are fetched from Google Fonts by `next/font` at build time, so the first build needs internet access.

## Structure

```
app/
  layout.tsx         DM Sans + Manrope via next/font, metadata, viewport
  page.tsx           renders all sections in order
  globals.css        tailwind layers, colour vars (--g --t --m --s --o), fluid gutter (--p), base type
components/
  Header · Hero · About · Services · Story · Portfolio · Team · Testimonials · Cta · Blog · Footer
  ui/
    Reveal.tsx       fade-up on scroll (+ shared IntersectionObserver / useInView)
    Words.tsx        masked word-by-word heading reveal   ("|" in the text = line break)
    Photo.tsx        wipe reveal + parallax + hover zoom  (+ useParallax hook)
    CountUp.tsx      eased number counter
    Button.tsx       mint / dark variants, fill-wipe hover
    Icon.tsx         inline SVG set (paths in icons.ts)
    Label.tsx        leaf-bulleted section label
    StatCard.tsx     "Projects 440+" card (About + CTA)
lib/data.ts          all copy & content: services, projects, team, reviews, logos, footer…
public/img/          21 JPGs (mower, greenhouse, planting, … p1–p8)
```

## Notes

- **Tailwind v3.4.** Colours (`g t m s o`), the fluid gutter (`px-p`), fonts, keyframes and the design's desktop-first breakpoints live in `tailwind.config.ts`.
  Breakpoints are max-width variants: `lt-1100:` `lt-1000:` `lt-860:` `lt-600:` `lt-520:` `lt-360:`.
- Font sizes in the config (`text-sm` = 14px, etc.) intentionally carry **no line-height**, matching the preview's 1.65 body leading.
- Photo corner radius is a CSS variable: `className="[--r:20px] lt-860:[--r:16px]"`.
- Motion respects `prefers-reduced-motion`.
- Edit content in `lib/data.ts`; swap images by replacing files in `public/img/` (same names).
