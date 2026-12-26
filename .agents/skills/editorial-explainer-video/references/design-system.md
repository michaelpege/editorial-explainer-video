# Editorial Explainer Design System Reference

## 1. Typography (Max 2 Fonts)

Install via `npx remotion add @remotion/google-fonts`:
- **Display**: `@remotion/google-fonts/Fraunces` (`weights: ["600", "700"]`, both `normal` and `italic`)
- **UI & Numbers**: `@remotion/google-fonts/PlusJakartaSans` (`weights: ["500", "600", "700", "800"]`, always add `fontVariantNumeric: "tabular-nums"` on numbers)

## 2. Color Tokens (Risograph Sandstone)

| Token | Hex | Role |
| :--- | :--- | :--- |
| `paper` | `#F3EAD8` | Primary warm sandstone background |
| `paperDeep` | `#E9DEC7` | Subtle surface tint / callout strip |
| `paperCard` | `#FAF5EA` | Bright paper cutout / illustration fill |
| `ink` | `#1E242B` | Headlines, contours, axis lines |
| `inkMuted` | `#5E6266` | Secondary labels, low-effect items |
| `inkSubtle` | `#8B877E` | Footnotes, benchmark labels |
| `teal` / `tealDeep` | `#2A8C82` / `#1B6B63` | Protective, positive, stabilizing metrics |
| `terracotta` / `terracottaDeep` | `#E05A47` / `#C43E2B` | Risk, breakup drivers, urgent highlights |
| `marigold` / `marigoldDeep` | `#E8A838` / `#C98512` | #1 standout highlight, warm accents |
| `stone` | `#B9B1A1` | Negligible / non-significant values |

## 3. Magnitude-Driven Visual Scaling

Always map normalized magnitude `intensity01 = Math.min(1, Math.abs(value) / maxAbs)` to **four synchronized channels**:
1. **Color Saturation**: Lerp from muted pale stone `#CEC6B6` (at `0.0`) → vibrant midtone (`0.65`) → deep saturated ink (`1.0`).
2. **Geometry Size**: Scale bar height (`13px → 30px`), lollipop dot radius (`9px → 24px`), or flex pillar weight proportionally with `intensity01`.
3. **Numeral Scale**: Scale displayed numeric font size (`22px → 38px` for bars, `26px → 56px` for columns) with `intensity01`.
4. **Typographic Weight**: Use `800` + `#1E242B` ink for strong effects (`> 0.50`), `600` + `#5E6266` muted ink for weak/negligible effects.

## 4. Editorial Ink & Wash SVG Filter Recipe

Apply a subtle 5fps hand-drawn line boil to `<g filter="url(#ink-wobble)">` (keep text labels *outside* the filter so typography stays razor sharp):

```tsx
const boilSeed = Math.floor(frame / 6) % 4;
const freq = 0.042 + boilSeed * 0.002;

<filter id="ink-wobble" x="-12%" y="-12%" width="124%" height="124%">
  <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={3} seed={boilSeed + 1} result="noise" />
  <feDisplacementMap in="SourceGraphic" in2="noise" scale={2.4} xChannelSelector="R" yChannelSelector="G" />
</filter>
```

Layer loose translucent ellipses/rects (`opacity: 0.24–0.38`, offset `2–4px` from center) **behind** crisp `2.6–3.6px` `#1E242B` `strokeLinecap="round"` contours, plus subtle diagonal cross-hatch shading strokes (`opacity: 0.32–0.45`).

## 5. Responsive Layout Guardrails

- **16:9 (`1920×1080`)**: `padX: 112`, `padY: 72`, headline `76–100px`, two-column unboxed splits separated by a single `1.5px` hairline rule.
- **9:16 (`1080×1920`)**: `padX: 72`, `padY: 96`, headline `68–86px`, vertically centered stacks (`justifyContent: "center"`, `gap: 52–90px`) so no awkward empty voids appear in the middle or bottom.
