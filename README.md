# VERDANA Store — Next.js 14

Premium ecommerce landing page built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open browser
http://localhost:3000
```

## 📁 Project Structure

```
verdana-store/
├── app/
│   ├── globals.css          # Global styles, CSS variables, animations
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page (composes all sections)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Fixed nav with scroll-stuck effect
│   │   └── Footer.tsx       # Dark footer with links
│   ├── sections/
│   │   ├── Hero.tsx         # Full-height hero with parallax
│   │   ├── Marquee.tsx      # Infinite scrolling text strip
│   │   ├── Collections.tsx  # 2-col collection cards with 3D tilt
│   │   ├── ScrollRow.tsx    # Giant scrolling outline text
│   │   ├── Showcase.tsx     # Featured product card
│   │   ├── Products.tsx     # 4x2 product grid with stagger reveal
│   │   ├── PromoBanner.tsx  # Dark promo with stats
│   │   ├── Testimonials.tsx # 3-col review cards
│   │   └── Newsletter.tsx   # Email signup
│   └── ui/
│       ├── Cursor.tsx       # Custom cursor with lag ring
│       ├── ProgressBar.tsx  # Scroll progress bar
│       └── BackToTop.tsx    # Back to top button
├── lib/
│   ├── data.ts              # All static data (products, nav, etc.)
│   └── hooks.ts             # Custom hooks (cursor, scroll, tilt, reveal)
├── tailwind.config.ts       # Custom colors, fonts, animations
└── package.json
```

## ✨ Features

- **Custom Cursor** — dot + laggy ring, scales on hover
- **Scroll Progress Bar** — green gradient at top
- **Back to Top** — appears after 400px scroll
- **Sticky Navbar** — blur + border on scroll, VEXO diagonal separators
- **Hero Parallax** — product & headline move at different scroll speeds
- **Ambient Glow Orbs** — animated radial gradients in hero
- **Scroll Reveal** — every section fades/slides up with IntersectionObserver
- **Staggered Cards** — products appear one-by-one with delay
- **3D Tilt Effect** — collection, showcase, product cards tilt on mouse
- **Infinite Marquee** — smooth CSS animation marquee
- **Collection Cards** — title slides up on hover, bg scales
- **Cart Interactions** — button changes to ✓ Added
- **Wishlist Toggle** — ♡ / ♥ with scale animation
- **Newsletter** — validation + success state

## 🎨 Color Palette

```
--sage:       #7B9669   (primary accent)
--sage-mid:   #6C8480
--sage-light: #BAC8B1
--sage-pale:  #D4E0CE
--forest:     #404E3B   (dark green)
--bg:         #E8EDEA   (page background)
--white:      #F4F7F4   (section background)
--dark:       #1C1C1A   (text, buttons)
```

## 📦 Dependencies

```json
{
  "next": "14.2.5",
  "react": "^18",
  "framer-motion": "^11.3.8",  // available for enhanced animations
  "clsx": "^2.1.1",
  "tailwindcss": "^3.4.1"
}
```

## 🔧 Customization

- **Products** — edit `lib/data.ts` → `PRODUCTS` array
- **Colors** — edit `app/globals.css` CSS variables or `tailwind.config.ts`
- **Fonts** — change in `app/globals.css` Google Fonts import
- **Animations** — tweak in `tailwind.config.ts` keyframes section
