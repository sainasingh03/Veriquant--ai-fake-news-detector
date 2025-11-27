# VERIQUANT UI Kit Documentation
## Futuristic Editorial × Newspaper Hybrid Design System

**Version:** 1.0.0  
**Last Updated:** November 25, 2025  
**Theme:** CyberPress Cutout UI

---

## Table of Contents

1. [Color System](#color-system)
2. [Typography](#typography)
3. [Components](#components)
4. [Animations](#animations)
5. [Grid & Spacing](#grid--spacing)
6. [Effects & Overlays](#effects--overlays)
7. [Lottie Animations](#lottie-animations)
8. [Implementation Guide](#implementation-guide)

---

## Color System

### Editorial Palette

| Token | Value | Hex | Usage |
|-------|-------|-----|-------|
| `--editorial-ink` | `oklch(0.15 0 0)` | `#080E15` | Headlines, primary text |
| `--editorial-paper` | `oklch(0.06 0.01 240)` | `#0B1220` | Background base |
| `--editorial-red` | `oklch(0.55 0.22 25)` | `#D9534F` | False verdicts, alerts |
| `--editorial-blue` | `oklch(0.60 0.18 250)` | `#5B8FC7` | Links, info states |
| `--editorial-gold` | `oklch(0.65 0.15 75)` | `#FFDCA6` | Highlights, accents |

### Neon Accents (CyberPress)

| Token | Value | Hex | Usage |
|-------|-------|-----|-------|
| `--neon-cyan` | `oklch(0.75 0.18 190)` | `#63E8FF` | Primary CTA, neon glow |
| `--laser-lavender` | `oklch(0.70 0.15 290)` | `#B698FF` | Secondary accent |
| `--gold-tint` | `oklch(0.75 0.12 75)` | `#FFDCA6` | Highlights |

### Semantic Colors

| Token | Purpose | Color |
|-------|---------|-------|
| `--editorial-verified` | True verdicts | Green (`#4CAF50`) |
| `--editorial-disputed` | False verdicts | Red (`#D9534F`) |
| `--editorial-neutral` | Mixed/uncertain | Grey (`#8A9AAE`) |

### Tailwind Usage

```tsx
// Color classes
<div className="bg-accent text-accent-foreground">...</div>
<div className="text-editorial-verified">...</div>
<div className="border-accent">...</div>

// Opacity modifiers
<div className="bg-accent/20">...</div>
<div className="border-accent/30">...</div>
```

---

## Typography

### Font Families

1. **Headlines (Serif):** Libre Baskerville
   - Editorial authenticity
   - Classic newspaper masthead feel
   - Weight: 400, 700

2. **Body (Sans-serif):** Inter
   - Clean readability
   - Modern UI text
   - Weight: 300-800

3. **Code/Evidence (Monospace):** JetBrains Mono
   - Technical content
   - Evidence snippets
   - Weight: 400-600

### Typography Scale

| Class | Size | Weight | Letter Spacing | Usage |
|-------|------|--------|----------------|-------|
| `.headline-xl` | 4rem (64px) | 700 | -0.03em | Hero headlines |
| `.headline-lg` | 2.5rem (40px) | 700 | -0.02em | Section headings |
| `.headline-md` | 1.75rem (28px) | 700 | -0.01em | Card titles |
| `.byline` | 0.875rem (14px) | 500 | 0.05em | Labels, tags |
| `.body-text` | 1.125rem (18px) | 400 | normal | Article body |

### Implementation

```tsx
// Headline styles
<h1 className="headline-xl neon-text">Breaking Verdict</h1>
<h2 className="headline-lg">How It Works</h2>
<h3 className="headline-md">Deep Analysis</h3>

// Body text
<p className="body-text">Advanced machine learning...</p>
<p className="editorial-sans">Interface text</p>

// Labels and metadata
<span className="byline">AI-POWERED VERIFICATION</span>

// Code and evidence
<code className="editorial-mono">Evidence snippet</code>
```

---

## Components

### 1. Buttons

#### Primary CTA
```tsx
<button className="px-8 py-4 bg-accent text-accent-foreground editorial-sans font-semibold neon-glow hover:bg-accent/90 transition-colors">
  Start Analysis
</button>
```

**Props:** Standard button props  
**Variants:** `primary`, `secondary`, `ghost`, `icon`  
**States:** `default`, `hover`, `active`, `disabled`

#### Secondary
```tsx
<button className="px-8 py-4 border-2 border-accent editorial-sans font-semibold hover:bg-accent hover:text-accent-foreground transition-colors">
  View Archives
</button>
```

#### Ghost
```tsx
<button className="px-6 py-3 editorial-sans text-accent hover:bg-accent/10 transition-colors">
  Learn More
</button>
```

#### Icon Button
```tsx
<button className="w-12 h-12 flex items-center justify-center border-2 border-accent hover:bg-accent hover:text-accent-foreground transition-colors">
  <ArrowRight className="w-5 h-5" />
</button>
```

### 2. Cards

#### Standard Card
```tsx
<div className="border border-border bg-card p-6">
  {/* Content */}
</div>
```

**Use case:** Default container for content

#### Hologram Card (Glassmorphism)
```tsx
<div className="border border-border bg-card p-6 hologram">
  {/* Content */}
</div>
```

**Features:**
- Semi-transparent background
- Backdrop blur
- Neon border
- Futuristic feel

#### Elevated Card (Neon Glow)
```tsx
<div className="border-2 border-accent bg-card p-6 neon-glow">
  {/* Content */}
</div>
```

**Use case:** Featured content, CTAs

#### Paper Card (Editorial Texture)
```tsx
<div className="border border-border bg-card p-6 paper-texture">
  {/* Content */}
</div>
```

**Features:**
- Subtle horizontal line texture
- Editorial newspaper feel
- Classic aesthetic

### 3. Verdict Banners

```tsx
// Component structure
<div className={`border-l-4 ${borderColor} ${backgroundColor} p-6`}>
  <span className={`byline ${textColor}`}>{verdict}</span>
  <p className="editorial-sans text-sm text-muted-foreground">
    {description}
  </p>
</div>
```

**Variants:**
- `TRUE` - Green, verified
- `MOSTLY_TRUE` - Light green
- `MIXED` - Grey, neutral
- `MISLEADING` - Light red
- `FALSE` - Red, disputed
- `UNSUPPORTED` - Muted

### 4. Tables

```tsx
<table className="w-full">
  <thead className="bg-secondary border-b-2 border-accent/30">
    <tr>
      <th className="px-6 py-4 text-left byline text-foreground">
        Column Header
      </th>
    </tr>
  </thead>
  <tbody className="bg-card">
    <tr className="border-b border-border hover:bg-muted/30 transition-colors">
      <td className="px-6 py-4 editorial-sans">Cell content</td>
    </tr>
  </tbody>
</table>
```

**Features:**
- Hover row highlighting
- Bordered cells
- Editorial typography
- Responsive overflow

### 5. Alert Cards

```tsx
// Info Alert
<div className="border border-blue-500/30 bg-blue-500/10 p-4 rounded-lg flex items-start gap-3">
  <Info className="w-5 h-5 text-blue-500" />
  <div>
    <h5 className="editorial-sans font-semibold text-blue-500">Title</h5>
    <p className="editorial-sans text-sm text-muted-foreground">Message</p>
  </div>
</div>
```

**Types:** `info`, `success`, `warning`, `error`

### 6. Navigation Components

#### Masthead
```tsx
<header className="border-b-4 border-accent/30 bg-secondary/30">
  <div className="container mx-auto px-4 py-6">
    <h1 className="headline-lg text-accent">VERIQUANT</h1>
    <p className="byline text-muted-foreground">TRUTH THROUGH TECHNOLOGY</p>
  </div>
</header>
```

#### Headline Ticker
```tsx
<div className="border-y-2 border-accent/30 bg-secondary/20 overflow-hidden">
  <div className="headline-scroll editorial-serif text-sm py-2">
    BREAKING: Latest updates • Analysis complete • New features
  </div>
</div>
```

**Animation:** Continuous scroll, CSS keyframes

#### Footer
```tsx
<footer className="border-t-4 border-accent/30 bg-secondary/30 mt-20">
  <div className="container mx-auto px-4 py-8">
    <div className="text-center text-sm editorial-sans text-muted-foreground">
      <p>&copy; 2024 VERIQUANT. All rights reserved.</p>
    </div>
  </div>
</footer>
```

---

## Animations

### Hover Effects (Framer Motion)

```tsx
// Scale transform
<motion.div whileHover={{ scale: 1.05 }}>...</motion.div>

// Lift effect
<motion.div whileHover={{ y: -4 }}>...</motion.div>

// Neon glow
<motion.div whileHover={{ boxShadow: "0 0 30px rgba(99, 232, 255, 0.5)" }}>
  ...
</motion.div>
```

### Loading States

#### Spinner
```tsx
<div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
```

#### Skeleton
```tsx
<div className="h-4 bg-muted rounded animate-pulse" />
<div className="h-4 bg-muted rounded animate-pulse w-3/4" />
<div className="h-4 bg-muted rounded animate-pulse w-1/2" />
```

### Entrance Animations

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

### Background Animations

#### Floating Newspaper Sheets
```css
@keyframes floatPaper {
  0% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
  50% { transform: translateY(-30px) rotate(2deg); opacity: 0.5; }
  100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
}

.newspaper-sheet {
  animation: floatPaper 20s ease-in-out infinite;
}
```

#### Scrolling Headlines
```css
@keyframes scrollLeft {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.headline-scroll {
  animation: scrollLeft 60s linear infinite;
}
```

---

## Grid & Spacing

### Container System

```tsx
<div className="container mx-auto px-4">
  {/* Max-width responsive container */}
</div>
```

**Breakpoints:**
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Grid Layouts

#### 2-Column Editorial
```tsx
<div className="grid md:grid-cols-2 gap-6">
  <div>{/* Article content */}</div>
  <div>{/* Evidence rail */}</div>
</div>
```

#### 3-Column Features
```tsx
<div className="grid md:grid-cols-3 gap-8">
  {features.map(feature => <FeatureCard key={feature.id} />)}
</div>
```

#### 4-Column Stats
```tsx
<div className="grid md:grid-cols-4 gap-6">
  {stats.map(stat => <StatCard key={stat.label} />)}
</div>
```

### Spacing Scale

| Value | Size | Usage |
|-------|------|-------|
| `2` | 0.5rem (8px) | Tight spacing |
| `4` | 1rem (16px) | Small spacing |
| `6` | 1.5rem (24px) | Medium spacing |
| `8` | 2rem (32px) | Large spacing |
| `12` | 3rem (48px) | Section spacing |
| `16` | 4rem (64px) | Major sections |
| `20` | 5rem (80px) | Hero spacing |

---

## Effects & Overlays

### Glassmorphism (Hologram Effect)

```css
.hologram {
  background: linear-gradient(
    135deg,
    rgba(99, 232, 255, 0.1) 0%,
    rgba(181, 156, 255, 0.1) 100%
  );
  border: 1px solid rgba(99, 232, 255, 0.3);
  backdrop-filter: blur(10px);
}
```

**Usage:** Feature cards, modals, overlays

### Paper Texture

```css
.paper-texture::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    var(--color-foreground) 2px,
    var(--color-foreground) 3px
  );
  opacity: 0.015;
  pointer-events: none;
}
```

**Usage:** Editorial cards, article backgrounds

### Neon Glows

```css
/* Box glow */
.neon-glow {
  box-shadow: 
    0 0 10px rgba(99, 232, 255, 0.3),
    0 0 20px rgba(99, 232, 255, 0.2),
    0 0 30px rgba(99, 232, 255, 0.1);
}

/* Text glow */
.neon-text {
  text-shadow: 
    0 0 10px rgba(99, 232, 255, 0.5),
    0 0 20px rgba(99, 232, 255, 0.3);
}
```

### Animated SVG Borders

```tsx
<svg className="absolute inset-0 pointer-events-none" style={{ width: '100%', height: '100%' }}>
  <rect
    x="2"
    y="2"
    width="calc(100% - 4px)"
    height="calc(100% - 4px)"
    fill="none"
    stroke="url(#neonGradient)"
    strokeWidth="2"
    strokeDasharray="10 5"
    className="animate-dash"
  />
  <defs>
    <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#63E8FF" />
      <stop offset="50%" stopColor="#B698FF" />
      <stop offset="100%" stopColor="#63E8FF" />
    </linearGradient>
  </defs>
</svg>
```

---

## Lottie Animations

### Animation Files

All Lottie animations are located in `public/lottie/`

| File | Description | Usage | Duration |
|------|-------------|-------|----------|
| `cutout-float.json` | Floating newspaper cutouts with torn edges | Background layer | Loop |
| `scan-grid.json` | Vertical neon scanning grid | Background layer | 7s loop |
| `fold-open.json` | Paper fold-open animation | Analysis start | 2s |
| `ink-dust.json` | Floating ink particle dust | Background layer | Loop |
| `ticker-scroll.json` | Animated headline ticker | Masthead | Loop |
| `hologram-reveal.json` | Holographic verdict bloom | Verdict reveal | 3s |
| `data-pulse.json` | Data processing pulse waves | Loading state | Loop |
| `logo-eyelens.json` | Animated logo with eye/lens | Brand animation | 5s |

### Implementation

```tsx
import Lottie from 'lottie-react';
import animationData from '@/public/lottie/hologram-reveal.json';

<Lottie
  animationData={animationData}
  loop={false}
  autoplay={true}
  style={{ width: 200, height: 200 }}
/>
```

### Performance Tips

1. **Lazy load animations:**
```tsx
const animationData = lazy(() => import('@/public/lottie/animation.json'));
```

2. **Respect reduced motion:**
```tsx
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

<Lottie
  animationData={animationData}
  loop={!prefersReducedMotion}
  autoplay={!prefersReducedMotion}
/>
```

3. **Optimize file sizes:**
- Keep animations under 50KB
- Remove unnecessary layers
- Simplify paths

---

## Implementation Guide

### Quick Start

1. **Import fonts in layout:**
```tsx
// Already configured in globals.css
@import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
```

2. **Use design tokens:**
```tsx
// Colors via Tailwind
<div className="bg-accent text-accent-foreground">

// Typography
<h1 className="headline-xl neon-text">

// Effects
<div className="hologram neon-glow">
```

3. **Add animations:**
```tsx
import { motion } from 'framer-motion';

<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive element
</motion.div>
```

### ShadCN Compatibility

All components are compatible with ShadCN/UI. Override default styles:

```tsx
import { Button } from '@/components/ui/button';

<Button className="neon-glow editorial-sans">
  Custom styled button
</Button>
```

### Accessibility

- **Keyboard navigation:** All interactive elements focusable
- **ARIA labels:** Descriptive labels for screen readers
- **Color contrast:** WCAG AA compliant (4.5:1 minimum)
- **Reduced motion:** Respects `prefers-reduced-motion`
- **Focus indicators:** Visible focus rings using `--ring` color

### Best Practices

1. **Consistent spacing:** Use spacing scale (4, 6, 8, 12, 16, 20)
2. **Typography hierarchy:** headline-xl → headline-lg → headline-md → body
3. **Color usage:** Semantic colors for meaning (verified = green, disputed = red)
4. **Animation restraint:** Don't overuse neon glows; reserve for CTAs
5. **Performance:** Lazy load heavy animations, optimize images

---

## Component Props Reference

### Button Component

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}
```

### Card Component

```typescript
interface CardProps {
  variant?: 'standard' | 'hologram' | 'elevated' | 'paper';
  className?: string;
  children: React.ReactNode;
}
```

### Verdict Banner

```typescript
interface VerdictBannerProps {
  verdict: 'true' | 'mostly_true' | 'mixed' | 'misleading' | 'false' | 'unsupported';
  confidence?: number;
  description?: string;
  className?: string;
}
```

---

## Visual Examples

Visit `/ui-kit` route to see live interactive examples of all components.

---

## Support & Updates

**Documentation:** This file  
**Live Preview:** `/ui-kit` page  
**Version History:** See CHANGELOG.md  

For questions or contributions, refer to the main README.md.
