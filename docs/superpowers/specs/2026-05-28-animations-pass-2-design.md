# Portfolio Animation Pass 2 — Design Spec
**Date:** 2026-05-28
**Project:** harsh-portfolio (Jawad Ali Yousafzai — AI/ML Engineer)
**Builds on:** 2026-05-28-portfolio-overhaul-design.md

---

## Goals

1. Add global scroll progress bar and magnetic CTAs
2. Enrich HeroSection with typewriter, HUD draw animation, video parallax, tag pulse
3. Upgrade all 4 project simulators with richer animated UIs
4. Add project card tilt-in and number odometer animations
5. Add mouse parallax to About decoratives, multi-color skill tag glow
6. Add 3D tilt + shine sweep to Contact cards, footer gradient text

---

## New Files

### `src/components/ScrollProgress.tsx`
Fixed 2px cyan progress bar at very top of viewport.
- `useScroll` from Framer Motion to get `scrollYProgress` (0→1)
- `useSpring(scrollYProgress, { stiffness: 200, damping: 30 })` for smooth easing
- `scaleX` transform on a full-width div: `width: 100%, transformOrigin: left`
- Color: `#00f2fe`, `z-[99998]` (below LoadingScreen, above StickyNav)
- Respects `prefers-reduced-motion`: renders static 0-width bar (hidden)

---

## Modified Files

### `src/App.tsx`
- Import and render `<ScrollProgress />` as first child (before CustomCursor)

### `src/components/HeroSection.tsx`

**Typewriter subtitle:**
- Replace static `<p>AI & Machine Learning Engineer</p>` with a typewriter component
- State: `displayText: string`, `done: boolean`
- `useEffect` with `setInterval` at 45ms per character, starts after 1200ms delay
- Blinking cursor `|` appended while typing (CSS `animate-pulse`), removed when done
- Respects `prefers-reduced-motion`: show full text immediately

**HUD bracket draw animation:**
- 4 corner bracket divs currently render immediately
- Change to `motion.div` with `initial={{ opacity: 0, scale: 0.85 }}` → `animate={{ opacity: 1, scale: 1 }}`
- Stagger: top-left 0.2s, top-right 0.3s, bottom-left 0.4s, bottom-right 0.5s
- The inner border lines use `initial={{ width: 0, height: 0 }}` → `animate={{ width: 16, height: 16 }}` to draw in

**Video parallax:**
- Wrap video in a container with `overflow: hidden`
- Use `useScroll` + `useTransform` on `sectionRef` to map scroll [0,1] → `y: [0, 80]`
- Apply as `motion.video` with `style={{ y: videoParallax }}`
- Desktop only: skip on touch devices (`window.innerWidth < 768`)

**Tag pulse glow:**
- Each of the 4 specialty tags gets a `motion.span` with `animate={{ boxShadow }}` cycling
- Durations: 2.5s, 3.0s, 3.5s, 4.0s (staggered so they pulse out of sync)
- Glow: `0 0 8px rgba(0,242,254,0)` → `0 0 12px rgba(0,242,254,0.35)` → back
- Repeat: `Infinity`, `repeatType: 'reverse'`

**Magnetic CTAs:**
- Import `Magnet` from `./Magnet`
- Wrap the "Get in touch" `<a>` in `<Magnet>`
- Wrap the resume download `<a>` in `<Magnet>`

### `src/components/StickyNav.tsx`
- Wrap the "Get in touch" CTA `<a>` in `<Magnet>`

### `src/components/ContactButton.tsx`
- Read current file, wrap button/link in `<Magnet>`

### `src/components/ProjectsSection.tsx`

**Card tilt-in on scroll entry:**
- `ProjectCard` already uses `useScroll` + `useTransform` for scale
- Add additional `rotateX` transform: `useTransform(scrollYProgress, [0, 0.6], [8, 0])`
- Apply to `motion.article` via `style={{ scale, rotateX }}` with `perspective: 1200px` on wrapper

**Project number odometer roll:**
- Replace static number text with `<OdometerNumber value={project.number} />`
- `OdometerNumber`: on mount, animates from `"00"` to final value (`"01"`, `"02"`, etc.)
- Uses `motion.span` with `y: [20, 0]` and `opacity: [0, 1]` over 0.4s
- Triggered once on first viewport entry via IntersectionObserver

### `src/components/simulators/TradingBotSimulator.tsx`

**Animated SVG candlestick chart:**
- Replace random static bar chart with `CandlestickChart` sub-component
- 8 candles, each with: body (green/red rect), upper wick, lower wick
- Data regenerated every 2.5s (same interval as logs)
- Each candle body animates height from 0 to final via `motion.rect` with `scaleY` from 0→1
- Green = close > open (`#00f2fe`), red = close < open (`#ef4444`)

**Smooth price transition:**
- Price number uses `motion.span` with layout animation — smoothly transitions between values
- Color transitions via CSS `transition: color 0.3s`

### `src/components/simulators/MedicalAvatarSimulator.tsx`

**Brain scan ring:**
- Add animated SVG ring to vitals panel: dashed circle, `strokeDashoffset` animating continuously
- `animate={{ rotate: 360 }}` with `duration: 4, repeat: Infinity, ease: 'linear'`
- Inner dot pulsing: scale 1→1.3→1 at 1.5s intervals

**Slide-in messages:**
- Messages animate in with `motion.div` `initial={{ x: 20, opacity: 0 }}` → `animate={{ x: 0, opacity: 1 }}`
- Only the newest message (last in array) gets the entrance animation
- Use `key={messages.length}` to trigger on new message

### `src/components/simulators/FineTuningSimulator.tsx`

**Self-drawing loss curve:**
- SVG path gets `strokeDasharray` and `strokeDashoffset` animation
- On each new point added, animate `strokeDashoffset` from `pathLength` to 0
- Use `motion.path` with `initial={{ pathLength: 0 }}` → `animate={{ pathLength: 1 }}`

**GPU temperature meter:**
- Add a horizontal progress bar below the VRAM line
- Value: random 65–85°C, updates every 3s
- Bar fills left-to-right with color: green (<70°C) → yellow (70-80°C) → red (>80°C)
- Animated via `motion.div` `width` transition

### `src/components/simulators/AgentSwarmSimulator.tsx`

**Traveling dot on active connection lines:**
- When a connection line is active (e.g., orchestrator→researcher), a small circle travels along it
- Implemented via `motion.circle` with `cx`/`cy` animated from start point to end point
- Duration: 0.8s, `repeat: Infinity`, restarts when active agent changes

**Node scale on active:**
- Active node: `motion.div` with `animate={{ scale: 1.15 }}`, inactive: `scale: 1`
- Smooth spring transition: `type: 'spring', stiffness: 300, damping: 20`

### `src/components/AboutSection.tsx`

**Mouse parallax on decoratives:**
- Track `mousemove` on the section with `useRef` + `useState({ x, y })`
- Map mouse position to offset: `dx = (mouseX / width - 0.5) * 20` (max ±10px)
- Apply to each decorative `motion.div` via `animate={{ x: dx * multiplier, y: dy * multiplier }}`
- Each decorative has different multiplier (0.5, 0.8, 1.0, 1.3) for depth
- Smooth via `transition: { type: 'spring', stiffness: 80, damping: 20 }`
- Disabled on touch devices

**Multi-color skill tag glow:**
- Each skill tag on hover cycles through 3 glow colors
- `onMouseEnter` picks a color from `['#00f2fe', '#a5b4fc', '#4ade80']` based on `index % 3`
- Applied as `style={{ boxShadow: \`0 0 10px ${color}40\` }}` on hover via `motion.span` `whileHover`

### `src/components/ContactSection.tsx`

**3D tilt + shine sweep on cards:**
- Each contact `<a>` card becomes a `motion.div` with `onMouseMove` handler
- Calculates `rotateX` and `rotateY` from cursor position within card bounds (max ±8°)
- `style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}`
- Shine sweep: absolutely positioned `div` with `background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 50%, transparent 60%)`
- `backgroundPosition` transitions from `-200%` to `200%` on hover over 0.6s

**Footer gradient text:**
- Copyright and location spans use `motion.span` with `animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}`
- `background: linear-gradient(90deg, #ffffff, #00f2fe, #a5b4fc, #ffffff)`
- `backgroundSize: '200%'`, `WebkitBackgroundClip: 'text'`, `WebkitTextFillColor: 'transparent'`
- Duration: 6s, repeat: Infinity, ease: linear

---

## Animation Summary

| Component | Animation | Trigger |
|-----------|-----------|---------|
| ScrollProgress | scaleX fills on scroll | Scroll |
| HeroSection | Typewriter subtitle | Mount (1.2s delay) |
| HeroSection | HUD bracket draw | Mount stagger |
| HeroSection | Video parallax | Scroll |
| HeroSection | Tag pulse glow | Continuous |
| HeroSection CTAs | Magnetic follow | Hover |
| StickyNav CTA | Magnetic follow | Hover |
| ContactButton | Magnetic follow | Hover |
| ProjectCard | rotateX tilt-in | Scroll entry |
| ProjectCard number | Odometer roll | Viewport entry |
| TradingBot | Candlestick chart | Interval |
| TradingBot price | Smooth transition | State change |
| MedicalAvatar | Brain ring rotate | Continuous |
| MedicalAvatar messages | Slide in from right | New message |
| FineTuning loss curve | Self-drawing SVG path | Continuous |
| FineTuning GPU meter | Fill bar color | Interval |
| AgentSwarm lines | Traveling dot | Active agent |
| AgentSwarm nodes | Scale spring | Active agent |
| About decoratives | Mouse parallax | Mouse move |
| About skill tags | Multi-color glow | Hover |
| Contact cards | 3D tilt + shine | Hover |
| Contact footer | Gradient text cycle | Continuous |

All animations respect `prefers-reduced-motion`.

---

## Files Changed

```
src/
  components/
    ScrollProgress.tsx              (new)
    simulators/
      TradingBotSimulator.tsx       (modified)
      MedicalAvatarSimulator.tsx    (modified)
      FineTuningSimulator.tsx       (modified)
      AgentSwarmSimulator.tsx       (modified)
    HeroSection.tsx                 (modified)
    StickyNav.tsx                   (modified)
    ContactButton.tsx               (modified)
    ProjectsSection.tsx             (modified)
    AboutSection.tsx                (modified)
    ContactSection.tsx              (modified)
  App.tsx                           (modified)
```

---

## Out of Scope

- No new sections
- No backend changes
- No new dependencies (all Framer Motion, React, SVG — already available)
- No changes to build config
