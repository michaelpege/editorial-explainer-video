---
name: editorial-explainer-video
description: >-
  Turn a PDF, research paper, book chapter, or structured brief into a studio-grade
  editorial 2D explainer video (16:9 widescreen and/or 9:16 vertical) using Remotion,
  Editorial Ink & Wash illustrations, Vox-style magnitude-scaled data graphics on warm
  Risograph sandstone paper, strict 2-font typography (Fraunces + Plus Jakarta Sans),
  and brisk, human-paced local Kokoro-82M neural voiceover. Activate whenever the user
  asks to animate key ideas from a PDF, paper, book, or article into an explainer video.
---

# Editorial Explainer Video Skill (Risograph × Vox × Ink & Wash)

Follow this workflow to consistently turn any dense PDF, academic paper, or book into a concise, human-crafted 2D editorial explainer video—completely free of generic dark-mode "AI dashboard" aesthetics and robotic TTS.

## Non-Negotiable House Style Rules

1. **Zero "AI Slop"**: Never use dark-navy neon cards, glowing purple/cyan gradients, SaaS dashboard boxes, or multi-sentence text paragraphs on screen.
2. **Strict 2-Font Cap**: Use **at most 2 font families** across the entire video:
   - Display Headlines: **Fraunces** (700 + Italic 700 for key emphasis words)
   - Data, Labels & Numbers: **Plus Jakarta Sans** (600–800 with `fontVariantNumeric: "tabular-nums"`)
3. **Risograph Sandstone Palette**:
   - Canvas: `#F3EAD8` (warm sandstone paper with subtle halftone print grain)
   - Ink: `#1E242B` (hairline rules, contours, primary text)
   - Accents: Retro Teal `#2A8C82` (protective/positive), Terracotta `#E05A47` (risk/contrast), Marigold `#E8A838` (highlight/#1 callout), Warm Stone `#B9B1A1` (weak/near-zero)
4. **Data-Proportional Visual Encoding**: Every displayed number must physically drive its visual representation—larger magnitudes produce thicker bars, larger circle radii, bigger numerals, and deeper ink saturation (`colorByMagnitude` & `sizeByMagnitude` in [design-system.md](./references/design-system.md)).
5. **Editorial Ink & Wash Illustrations**: Prefer custom hand-inked SVG illustrations (`feTurbulence` + `feDisplacementMap` with subtle ~5fps line boil) layered over loose translucent watercolor washes (`opacity: 0.25–0.38`) that bleed softly past ink contours.
6. **Visual-First Text Diet**: Keep headlines to **2–6 words**. Never put full-sentence prose on screen—let the voiceover carry nuance while charts, pictograms, and Ink & Wash metaphors carry visual proof.

---

## End-to-End Production Workflow

### Step 1: Extract & Fact-Check Source Material
- Read the PDF/book/document thoroughly and build a **Verified Fact Ledger** (exact statistics, sample sizes, effect sizes, page/table citations, and key caveats/limitations).
- Never invent or round away critical qualifiers (e.g., small *k*, non-significant CIs, moderation vs. main effects).

### Step 2: Script & Slide Structure (Review Gate)
- Default to a **high-retention 6–7 slide arc (~65–85s)**:
  1. **Cold Open / Counter-Intuitive Hook** (challenge a common assumption in the first 3 seconds + scale counters + core stat pictogram)
  2. **Surprises / Ranked Findings** (zero-axis lollipop plots, proportional vertical columns, magnitude-scaled horizontal bars, visual metaphors)
  3. **Deeper Twist / Nuance** (bespoke Ink & Wash conceptual graphic)
  4. **Closing Curve / Takeaway Pillars** (slope/trend chart + 3 proportionally sized Risograph blocks + full source citation)
- Write scripts **for the ear, not the page**: short punchy clauses, contractions, rhetorical pauses (`—`, `?`, `!`), and spelled-out numbers.
- Unless the user explicitly says *"use the house style and render immediately"*, generate an HTML storyboard review deck (`script-proposals.html`) and wait for script approval before final rendering.

### Step 3: Expressive Local Neural Voiceover
- Run [synthesize_voiceover.py](./scripts/synthesize_voiceover.py) using **Kokoro-82M ONNX** (`kokoro-v1.0.fp16.onnx` + `voices-v1.0.bin`):
  - Default locked narrator: **Lively Male Blend (`65% am_fenrir + 35% am_puck`)**
  - Synthesize **phrase-by-phrase** at dynamic speeds (`1.18×–1.28×` on momentum build-ups, `1.15×–1.20×` on punchlines) with tight `140–240ms` pauses stitched between beats.
  - Apply the FFmpeg studio broadcast chain (`highpass=80Hz`, `+1.4dB @ 165Hz`, `+2.6dB @ 3.4kHz`, `acompressor`, `loudnorm -16 LUFS`).
  - Save exact durations and `phraseStartsSec` to `src/audioMeta.json` so every animation cue hits on the exact spoken beat.

### Step 4: Build Responsive 16:9 & 9:16 Remotion Scenes
- Follow `remotion-create` and `remotion-markup` skills (`useCurrentFrame()` in leaf components, `interpolate()` + `Easing.bezier()`, no CSS animations, `<Audio>` from `@remotion/media`, `<TransitionSeries>` from `@remotion/transitions`).
- Register BOTH `1920×1080` (16:9) and `1080×1920` (9:16) compositions sharing responsive layout metrics (`getLayoutMetrics(width, height)`).
- Consult [design-system.md](./references/design-system.md) for exact tokens, magnitude scaling functions, and Ink & Wash SVG filter recipes.

### Step 5: Verify Before & After Final Render
1. Run `npx tsc --noEmit` and `npx eslint src` — must exit `0`.
2. Render 1 late-scene verification still per slide via `npx remotion still` and visually inspect every frame for clipping, safe margins, contrast, and vertical 9:16 balance.
3. Render final MP4s (`npx remotion render <CompId> out/<name>.mp4`) only after visual approval.
4. Probe every rendered MP4 with `ffprobe` to confirm exact resolution, `30 fps`, duration, non-zero size, and stereo AAC audio stream.
