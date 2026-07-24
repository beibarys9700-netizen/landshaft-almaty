# Responsive Mobile Plan — landshaft-almaty

Tailwind v4 CSS-first config. Mobile-first: base classes target smallest screens, sm:/md:/lg: variants scale up. Desktop layout unchanged.

---

## CRITICAL

### 1. Stats.tsx

**Root cause**: 3-column grid never collapses; `text-5xl` overflows at 375px.

Line 113 — grid container:
- FROM: `grid grid-cols-3 gap-8`
- TO: `grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8`

Line 60 — stat number text:
- FROM: `text-5xl md:text-6xl`
- TO: `text-3xl sm:text-5xl md:text-6xl`

### 2. Hero.tsx

**Root cause**: `h-screen` clips behind mobile browser chrome; heading too large for narrow viewports.

Line 15 — section height:
- FROM: `h-screen`
- TO: `h-dvh` (dynamic viewport height, resolves to 100dvh)

Line 43 — main heading:
- FROM: `text-6xl md:text-8xl lg:text-9xl`
- TO: `text-4xl sm:text-6xl md:text-8xl lg:text-9xl`

Line 36 — SVG logo:
- FROM: `w-40 h-24`
- TO: `w-24 h-16 sm:w-40 sm:h-24`

Line 35 — logo wrapper margin:
- FROM: `mb-8`
- TO: `mb-4 sm:mb-8`

Line 48 — subtitle margin:
- FROM: `mb-12`
- TO: `mb-6 sm:mb-12`

Line 55 — CTA button padding:
- FROM: `px-8 py-4`
- TO: `px-5 py-3 sm:px-8 sm:py-4`

---

## HIGH

### 3. About.tsx (page) — Image section

**Root cause**: 2-col image grid stays fixed; thumbnails too small at 375px.

Line 68:
- FROM: `grid grid-cols-2 gap-4`
- TO: `grid grid-cols-1 sm:grid-cols-2 gap-4`

Line 70, 75 — both images:
- FROM: `h-80`
- TO: `h-56 sm:h-80`

### 4. ServicesPage.tsx — Service detail images

**Root cause**: `h-[400px]` is rigid across all breakpoints.

Lines 54, 65, 104 — all three `<img>` elements:
- FROM: `h-[400px]`
- TO: `h-[220px] sm:h-[320px] lg:h-[400px]`

### 5. AboutSection.tsx — Feature image

**Root cause**: `h-[500px]` causes oversized image on mobile.

Line 18:
- FROM: `h-[500px]`
- TO: `h-[280px] sm:h-[400px] lg:h-[500px]`

### 6. Services.tsx — Touch-invisible hover overlays

**Root cause**: Feature list only shows via `group-hover:*`, which doesn't fire on touch devices.

Lines 70-72 — overlay container:
- FROM: `opacity-0 group-hover:opacity-100`
- TO: `opacity-0 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100` and add `hover:opacity-100` — but simpler approach: on mobile, show the overlay after a brief delay or always show a static version.

**Better approach**: Replace the hover-only reveal with a visible-by-default feature list on mobile, hover-reveal on desktop.

Line 70 — the overlay div wrapping features:
- FROM: `absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`
- TO: `absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300`

Line 72 — the features slide-up wrapper:
- FROM: `absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500`
- TO: `absolute bottom-0 left-0 right-0 p-4 sm:p-6 transform translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-500`

Line 75 — feature text size:
- FROM: `text-sm`
- TO: `text-xs sm:text-sm`

---

## MEDIUM

### 7. Page Heroes — All four pages

**Root cause**: `text-5xl` overflows at 375px. All four page heroes share the same pattern.

**About.tsx line 12:**
- FROM: `text-5xl md:text-6xl`
- TO: `text-3xl sm:text-5xl md:text-6xl`

**ServicesPage.tsx line 20:**
- FROM: `text-5xl md:text-6xl`
- TO: `text-3xl sm:text-5xl md:text-6xl`

**Portfolio.tsx line 33:**
- FROM: `text-5xl md:text-6xl`
- TO: `text-3xl sm:text-5xl md:text-6xl`

**Contact.tsx line 10:**
- FROM: `text-5xl md:text-6xl`
- TO: `text-3xl sm:text-5xl md:text-6xl`

### 8. Projects.tsx — Grid and overlay text

**Root cause**: 2-col grid on mobile with `text-2xl` overlay in ~170px columns; pin icon invisible on touch.

Line 60 — grid:
- FROM: `grid grid-cols-2 md:grid-cols-3 gap-4`
- TO: `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4`

Line 63 — card aspect ratio:
- FROM: `aspect-[4/5]`
- TO: `aspect-[3/4] sm:aspect-[4/5]`

Line 75 — overlay title:
- FROM: `text-2xl md:text-3xl`
- TO: `text-lg sm:text-2xl md:text-3xl`

Line 71 — overlay padding:
- FROM: `p-6`
- TO: `p-4 sm:p-6`

Line 83 — pin icon (also LOW #11):
- FROM: `opacity-0 group-hover:opacity-100`
- TO: `opacity-0 group-hover:opacity-100 md:opacity-0 md:group-hover:opacity-100` — or simply hide on mobile entirely: `hidden md:block opacity-0 group-hover:opacity-100`

**Chosen approach**: Hide pin on mobile since it's decorative and adds no value on touch.
- TO: `hidden md:block absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity`

### 9. Header.tsx — Logo-hamburger overlap below 360px

**Root cause**: Logo is `h-16` (64px), absolutely centered. Hamburger button sits in the flex row. Below ~360px they collide.

Line 114 — logo image:
- FROM: `h-16`
- TO: `h-12 sm:h-16`

Line 54 — nav bar height:
- FROM: `h-20`
- TO: `h-16 sm:h-20`

---

## LOW

### 10. BeforeAfter.tsx — Touch handling

**Root cause**: `handleTouchMove` updates position unconditionally (no `isDragging` check), while mouse drag requires `isDragging`. This causes the slider to jump on initial touch contact.

Line 13-18 — mouse handlers stay as-is.

Add a touch start handler (near line 10):
```tsx
const handleTouchStart = () => setIsDragging(true);
```

Line 50-57 — container event handlers, add `onTouchStart`:
- FROM: (no onTouchStart)
- TO: add `onTouchStart={handleTouchStart}` alongside existing `onTouchMove` and `onTouchEnd`

Line 20-24 — touch move handler, add guard:
- FROM: no `isDragging` check
- TO: add `if (!isDragging) return;` at the top of `handleTouchMove`

Also add `preventDefault` on touch to stop page scroll during drag:
```tsx
const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
  e.preventDefault();
  if (!isDragging) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
  setSliderPosition(Math.min(100, Math.max(0, x)));
};
```

Add `touch-action: none` to the container div via inline style or a Tailwind utility:
Line 51 — add `style={{ touchAction: 'none' }}` to the slider container div.

### 11. Projects.tsx — Pin icon on touch (covered in #8 above)

Already addressed: pin icon wrapper gets `hidden md:block` so it's removed from mobile layout entirely.

---

## Additional Observations (not in original list, worth addressing)

### Footer.tsx — 4-col grid on tablet

Line 25:
- FROM: `grid grid-cols-1 md:grid-cols-4 gap-12`
- TO: `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12`

This gives a 2-col layout on tablets (640-768px) before expanding to 4-col.

### ContactSection.tsx — Form padding

Line 58 — form wrapper:
- FROM: `p-8`
- TO: `p-5 sm:p-8`

Prevents form content from pressing against edges on small screens.

### Process.tsx — Step number circle

Already responsive (`grid-cols-1 md:grid-cols-4`), no changes needed.

### InstagramSection.tsx — Image grid

Already `grid-cols-2 md:grid-cols-4`, works well at all sizes.

### FAQ.tsx — Already single-column centered

No changes needed.

### Testimonials.tsx — Already `grid-cols-1 md:grid-cols-3`

No changes needed.

---

## Implementation Order

1. Stats.tsx (CRITICAL — most visible overflow)
2. Hero.tsx (CRITICAL — affects first-impression landing)
3. About.tsx page hero (MEDIUM #7)
4. ServicesPage.tsx hero + images (MEDIUM #7 + HIGH #4)
5. Portfolio.tsx hero + grid (MEDIUM #7 + #8)
6. Contact.tsx hero (MEDIUM #7)
7. AboutSection.tsx image (HIGH #5)
8. Services.tsx touch overlays (HIGH #6)
9. Header.tsx logo sizing (MEDIUM #9)
10. BeforeAfter.tsx touch fix (LOW #10)
11. Footer.tsx + ContactSection.tsx polish (bonus)

## Testing Checklist

- [ ] 375px (iPhone SE): all heroes readable, no horizontal scroll
- [ ] 375px: Stats section stacks vertically
- [ ] 375px: Service cards show feature lists without hover
- [ ] 375px: Header logo doesn't overlap hamburger
- [ ] 390px (iPhone 14): heading sizes comfortable
- [ ] 768px (iPad): footer shows 2-col, stats show 3-col
- [ ] 1024px+: all desktop layouts unchanged
- [ ] Touch device: BeforeAfter slider responds to drag without scroll interference
- [ ] Touch device: service card features visible
- [ ] No horizontal overflow at any breakpoint
