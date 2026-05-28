# Portfolio Comprehensive Overhaul — Design Spec
**Date:** 2026-05-28  
**Project:** harsh-portfolio (Jawad Ali Yousafzai — AI/ML Engineer)  
**Approach:** B — Comprehensive Overhaul

---

## Goals

1. Add missing UX elements: sticky nav, loading screen, resume download, availability badge
2. Fix fragile external dependencies (Figma CDN icons, motionsites.ai GIFs)
3. Add rich animations throughout with `prefers-reduced-motion` support
4. Split oversized `ProjectsSection.tsx` (514 lines) into focused files
5. Optimize `CanvasBackground` O(n²) particle connection loop
6. Add new `StatsSection` and availability signal in footer

---

## New Files

### `src/components/LoadingScreen.tsx`
Full-screen splash shown once per session (guarded by `sessionStorage`).
- Dark `#08080B` bg matching site theme
- "JAWAD ALI YOUSAFZAI" letters stagger in one-by-one via Framer Motion `staggerChildren`
- Thin cyan progress bar sweeps left-to-right over ~1.8s
- Whole screen dissolves upward (`y: 0 → -100%, opacity: 1 → 0`) on exit
- Unmounts from DOM after exit animation completes (`onAnimationComplete`)
- Respects `prefers-reduced-motion`: skips animation, instant dismiss

### `src/components/StickyNav.tsx`
Persistent nav that appears after scrolling past the hero section.
- Detects hero exit via `IntersectionObserver` on `#hero` sentinel
- Slides down from `y: -60` with spring easing on appear; slides back up on hide
- Style: `backdrop-blur-md`, `bg-white/5`, `border-b border-white/5`, `z-50`
- Left: "JAY" monogram / name
- Center: nav links (About, Services, Projects, Contact) with stagger fade-in
- Right: "Get in touch" CTA + resume download button (`/Jawad AI Developer.pdf`)
- Resume button: outlined style with download icon, `download` attribute

### `src/components/StatsSection.tsx`
Horizontal 4-stat animated counter row between About and Services.
- Stats: `3+ Years Experience`, `10K+ Daily Users`, `20+ Agents Built`, `80% Cost Reduction`
- Each counter animates from 0 to final value via `requestAnimationFrame` on viewport entry
- Each card has a shimmer border glow on hover (`box-shadow` transition with `#00f2fe`)
- Background: `#0C0C0C` matching Services section, rounded top corners
- Stagger entry: cards slide up from `y: 30` with 0.1s stagger delay

### `src/components/simulators/TradingBotSimulator.tsx`
Extracted from `ProjectsSection.tsx` — no logic changes.

### `src/components/simulators/MedicalAvatarSimulator.tsx`
Extracted from `ProjectsSection.tsx` — no logic changes.

### `src/components/simulators/FineTuningSimulator.tsx`
Extracted from `ProjectsSection.tsx` — no logic changes.

### `src/components/simulators/AgentSwarmSimulator.tsx`
Extracted from `ProjectsSection.tsx` — no logic changes.

---

## Modified Files

### `src/App.tsx`
New component order:
```
LoadingScreen → CustomCursor → CanvasBackground → HeroSection →
StickyNav → AboutSection → StatsSection → ServicesSection →
ProjectsSection → MarqueeSection → ContactSection
```

### `src/components/HeroSection.tsx`
Two additions to the existing hero layout:

**Availability badge** — placed below the specialty tags row:
- Green pulsing dot + text: `● OPEN TO WORK · 2026`
- Breathing scale pulse animation (`scale: 1 → 1.03`) on the dot
- Subtle green glow: `drop-shadow(0 0 8px rgba(74, 222, 128, 0.4))`
- Respects `prefers-reduced-motion`

**Resume download button** — placed in the bottom-bar controls area alongside the mute button:
- Label: "Resume" with a download icon
- Same glass-pill style as the "Get in touch" nav button
- `href="/Jawad AI Developer.pdf"` with `download` attribute

### `src/components/AboutSection.tsx`
- Remove 4 decorative `<img>` tags pointing to `shrug-person-78902957.figma.site`
- Replace with 4 pure CSS/SVG decorative geometric shapes (rotating rings, floating dots) using Framer Motion `animate` with `repeat: Infinity`
- Skill tags: stagger in on viewport entry via `FadeIn` with `delay={index * 0.05}` instead of rendering all at once

### `src/components/ServicesSection.tsx`
- Each service row slides in from `x: -40` (left) on viewport entry, not just `y`
- Uses existing `FadeIn` component — add `x` prop support if not already present, or inline `motion.div`

### `src/components/MarqueeSection.tsx`
- Replace `IMAGES` array (21 external motionsites.ai GIF URLs) with 12 local project screenshots:
  `Forge.png, Forge1.png, Forge2.png, lawlab.png, lawlab1.png, lawlab2.png, notch-hero.png, notch-mockup.png, notch-pricing.png, resumeiq-hero.png, resumeiq-feedback.png, resumeiq-score.png`
- All paths prefixed with `/` (served from `/public`)
- Each image gets `hover:scale-105` zoom with `transition-transform duration-300`
- Row split: 6 images in ROW_ONE, 6 in ROW_TWO (down from 11/10)

### `src/components/ProjectsSection.tsx`
- Remove the 4 simulator component definitions (moved to `simulators/` directory)
- Add imports from `./simulators/...`
- File goes from ~514 lines to ~130 lines
- Project number on each card gets `group-hover` glow flicker: `text-shadow` transition to `0 0 20px rgba(215,226,234,0.3)`

### `src/components/CanvasBackground.tsx`
**Performance optimization — spatial grid:**
- Divide canvas into cells of size `connectionDistance × connectionDistance`
- Each particle is assigned to a cell based on position
- Connection loop only checks particles in the same cell and 8 neighboring cells
- Reduces from O(n²) to approximately O(n × k) where k is average particles per cell (~5-8)
- On touch/mobile devices (`'ontouchstart' in window`): skip canvas entirely, return a CSS `radial-gradient` animated div instead

### `src/components/ContactSection.tsx`
- Add availability signal above the footer copyright line:
  `● Currently available for new AI/ML projects`
- Green dot, small mono text, same style as footer labels
- Contact cards: add ripple glow on hover (`box-shadow` expand transition with `rgba(0,242,254,0.15)`)

### `src/index.css`
- Add `@keyframes shimmer` for stat card border animation
- Add `@media (prefers-reduced-motion: reduce)` block disabling all custom keyframe animations
- Add `.status-badge` utility for the availability badge

---

## Animation Summary

| Component | Animation | Trigger |
|-----------|-----------|---------|
| LoadingScreen | Letter stagger + progress bar + dissolve up | Mount / exit |
| StickyNav | Slide down from y:-60, link stagger | Scroll past hero |
| StatsSection | Count-up numbers, card slide-up stagger | Viewport entry |
| HeroSection badge | Green dot breathing pulse | Continuous |
| AboutSection icons | Rotating rings, floating dots | Continuous |
| AboutSection tags | Stagger fade-in | Viewport entry |
| ServicesSection rows | Slide from x:-40 | Viewport entry |
| MarqueeSection images | scale hover zoom | Hover |
| ProjectsSection number | Glow flicker | Hover |
| ContactSection cards | Ripple glow expand | Hover |
| CanvasBackground | CSS radial-gradient pulse (mobile only) | Continuous |

All animations disabled/simplified under `prefers-reduced-motion: reduce`.

---

## File Structure After Overhaul

```
src/
  components/
    simulators/
      TradingBotSimulator.tsx      (new)
      MedicalAvatarSimulator.tsx   (new)
      FineTuningSimulator.tsx      (new)
      AgentSwarmSimulator.tsx      (new)
    LoadingScreen.tsx              (new)
    StickyNav.tsx                  (new)
    StatsSection.tsx               (new)
    HeroSection.tsx                (modified)
    AboutSection.tsx               (modified)
    ServicesSection.tsx            (modified)
    MarqueeSection.tsx             (modified)
    ProjectsSection.tsx            (modified)
    CanvasBackground.tsx           (modified)
    ContactSection.tsx             (modified)
    AnimatedText.tsx               (unchanged)
    ContactButton.tsx              (unchanged)
    CustomCursor.tsx               (unchanged)
    FadeIn.tsx                     (unchanged)
    LiveProjectButton.tsx          (unchanged)
    Magnet.tsx                     (unchanged)
    VideoModal.tsx                 (unchanged)
  App.tsx                          (modified)
  index.css                        (modified)
  main.tsx                         (unchanged)
```

---

## Out of Scope

- No backend / form submission (contact is links only — keep as-is)
- No dark/light mode toggle
- No i18n
- No new sections beyond StatsSection
- No changes to build config (Vite, Tailwind, PostCSS)
