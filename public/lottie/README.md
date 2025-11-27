# Lottie Animation Assets

This directory contains all Lottie animation files for the VERIQUANT UI Kit.

## Animation Files

### Background Animations

#### `cutout-float.json`
- **Purpose:** Floating newspaper cutouts with torn edges
- **Layer:** Background Layer 1
- **Duration:** Loop (infinite)
- **Size:** ~30-40KB recommended
- **Usage:** Main background animation for editorial feel

**Characteristics:**
- Torn newspaper edges
- Slow parallax movement
- Slight rotation (0-2°)
- Opacity: 0.3-0.5

**Implementation:**
```tsx
import Lottie from 'lottie-react';
import cutoutFloat from '@/public/lottie/cutout-float.json';

<Lottie
  animationData={cutoutFloat}
  loop={true}
  autoplay={true}
  style={{ position: 'absolute', width: '100%', height: '100%' }}
  className="opacity-30"
/>
```

---

#### `scan-grid.json`
- **Purpose:** Vertical neon scanning grid effect
- **Layer:** Background Layer 2
- **Duration:** 7 seconds (loop)
- **Size:** ~20-30KB recommended
- **Usage:** Futuristic scanning overlay

**Characteristics:**
- Cyan + lavender gradient lines
- Vertical scanning motion
- Repeats every 7 seconds
- Subtle neon glow

**Implementation:**
```tsx
<Lottie
  animationData={scanGrid}
  loop={true}
  autoplay={true}
  speed={0.8}
  className="mix-blend-screen opacity-20"
/>
```

---

#### `ink-dust.json`
- **Purpose:** Floating ink particle dust effect
- **Layer:** Background Layer 3
- **Duration:** Loop (infinite)
- **Size:** ~15-25KB recommended
- **Usage:** Adds texture and movement like old newspapers

**Characteristics:**
- Tiny floating particles
- Drifts upward slowly
- Grain-like appearance
- Very subtle opacity (0.1-0.2)

**Implementation:**
```tsx
<Lottie
  animationData={inkDust}
  loop={true}
  autoplay={true}
  speed={0.5}
  className="opacity-10 pointer-events-none"
/>
```

---

#### `ticker-scroll.json`
- **Purpose:** Animated headline ticker scrolling
- **Layer:** Masthead ticker bar
- **Duration:** Loop (infinite)
- **Size:** ~10-20KB recommended
- **Usage:** Live headline ticker strip

**Characteristics:**
- Serif typography
- Left-to-right scroll
- Glow underline on hover (CSS)
- Realistic news ticker feel

**Implementation:**
```tsx
<div className="border-y-2 border-accent/30 bg-secondary/20 overflow-hidden">
  <Lottie
    animationData={tickerScroll}
    loop={true}
    autoplay={true}
    speed={1}
  />
</div>
```

---

### Interactive Animations

#### `fold-open.json`
- **Purpose:** Paper fold-open animation for analysis start
- **Duration:** 2 seconds (one-shot)
- **Size:** ~25-35KB recommended
- **Usage:** Triggered when user clicks "Analyze"

**Characteristics:**
- Paper unfolding effect
- Reveals content underneath
- Smooth easing
- Plays once per trigger

**Implementation:**
```tsx
const [playAnimation, setPlayAnimation] = useState(false);

<Lottie
  animationData={foldOpen}
  loop={false}
  autoplay={playAnimation}
  onComplete={() => setPlayAnimation(false)}
/>

// Trigger on button click
<button onClick={() => setPlayAnimation(true)}>
  Start Analysis
</button>
```

---

#### `hologram-reveal.json`
- **Purpose:** Holographic verdict reveal bloom
- **Duration:** 3 seconds (one-shot)
- **Size:** ~30-40KB recommended
- **Usage:** Verdict result reveal animation

**Characteristics:**
- Blooming hologram effect
- Cyan/lavender colors
- Starts small, expands
- Fades in with glow

**Implementation:**
```tsx
const [showVerdict, setShowVerdict] = useState(false);

useEffect(() => {
  if (analysisComplete) {
    setShowVerdict(true);
  }
}, [analysisComplete]);

<Lottie
  animationData={hologramReveal}
  loop={false}
  autoplay={showVerdict}
  style={{ width: 300, height: 300 }}
/>
```

---

#### `data-pulse.json`
- **Purpose:** Data processing pulse waves
- **Duration:** Loop (infinite)
- **Size:** ~15-25KB recommended
- **Usage:** Loading state during analysis

**Characteristics:**
- Concentric pulse waves
- Neon cyan color
- Rhythmic pulsing
- Center origin

**Implementation:**
```tsx
const { isLoading } = useAnalysisState();

{isLoading && (
  <div className="flex items-center gap-3">
    <Lottie
      animationData={dataPulse}
      loop={true}
      autoplay={true}
      style={{ width: 60, height: 60 }}
    />
    <span className="editorial-sans">Processing analysis...</span>
  </div>
)}
```

---

#### `logo-eyelens.json`
- **Purpose:** Animated logo with eye/lens effect
- **Duration:** 5 seconds (can loop)
- **Size:** ~35-45KB recommended
- **Usage:** Brand animation on homepage/splash

**Characteristics:**
- Eye/lens opening animation
- Hexagon + torn newspaper hybrid
- Neon hologram effects
- Smooth reveal

**Implementation:**
```tsx
<Lottie
  animationData={logoEyeLens}
  loop={true}
  autoplay={true}
  style={{ width: 150, height: 150 }}
  className="neon-glow"
/>
```

---

## File Structure

```
public/
└── lottie/
    ├── README.md (this file)
    ├── cutout-float.json
    ├── scan-grid.json
    ├── ink-dust.json
    ├── ticker-scroll.json
    ├── fold-open.json
    ├── hologram-reveal.json
    ├── data-pulse.json
    └── logo-eyelens.json
```

---

## Performance Guidelines

### File Size Optimization

1. **Target sizes:**
   - Background loops: 15-30KB
   - Interactive animations: 25-40KB
   - Logo animations: 35-45KB

2. **Optimization techniques:**
   - Remove unnecessary layers
   - Simplify complex paths
   - Reduce keyframe density
   - Use solid colors over gradients when possible

### Loading Strategy

```tsx
// Lazy load heavy animations
const HologramReveal = lazy(() => 
  import('@/public/lottie/hologram-reveal.json')
);

// Preload critical animations
useEffect(() => {
  const preloadAnimation = async () => {
    await import('@/public/lottie/fold-open.json');
  };
  preloadAnimation();
}, []);
```

### Reduced Motion Support

Always respect user preferences:

```tsx
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

<Lottie
  animationData={animation}
  loop={!prefersReducedMotion}
  autoplay={!prefersReducedMotion}
  // Or completely skip animation
  {!prefersReducedMotion && <Lottie ... />}
/>
```

---

## Creating New Animations

### Design Specifications

1. **Canvas size:** 1000x1000px (square) for most animations
2. **Frame rate:** 30fps (standard)
3. **Color mode:** RGB
4. **Export format:** Lottie JSON (via Bodymovin plugin)

### After Effects Export Settings

```
Bodymovin Settings:
- Simplify (50%)
- Extract assets (for images)
- Skip images (unless necessary)
- Gzip JSON
```

### Testing Checklist

- [ ] Animation plays smoothly at 30fps
- [ ] File size under recommended limit
- [ ] Colors match design system
- [ ] Loop points are seamless (for looping animations)
- [ ] Works on mobile devices
- [ ] Respects reduced motion preference

---

## Browser Support

All animations tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

---

## Dependencies

Install Lottie React library:

```bash
npm install lottie-react
# or
bun add lottie-react
```

---

## Troubleshooting

### Animation Not Playing

1. Check file path is correct
2. Ensure Lottie library is installed
3. Verify JSON is valid (use jsonlint.com)
4. Check console for errors

### Performance Issues

1. Reduce animation complexity
2. Lower frame rate to 24fps
3. Implement lazy loading
4. Use CSS animations for simple effects

### Animation Stuttering

1. Reduce concurrent animations
2. Use `will-change: transform` CSS
3. Optimize JSON file size
4. Consider using GIF/WebP as fallback

---

## Resources

- **Lottie Files:** https://lottiefiles.com/
- **Bodymovin Plugin:** https://aescripts.com/bodymovin/
- **React Library:** https://www.npmjs.com/package/lottie-react
- **Animation Examples:** https://lottiefiles.com/featured

---

## License

All Lottie animations are proprietary to VERIQUANT project.  
Do not redistribute without permission.
