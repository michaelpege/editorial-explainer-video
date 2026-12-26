# Editorial Explainer Video — Predicting Nonmarital Relationship Dissolution

A studio-grade 2D editorial explainer video (16:9 widescreen & 9:16 vertical) animating the key empirical findings of **Le, Dove, Agnew, Korn, & Mutso (2010)** (*Personal Relationships, 17, 377–390* — a 33-year meta-analysis of 137 longitudinal studies and 37,761 participants), built with **Remotion**, **Editorial Ink & Wash SVG illustrations**, **Vox-style magnitude-scaled data charts**, and **Kokoro-82M local neural voiceover**.

This repository also ships the reusable **`editorial-explainer-video`** Antigravity agent skill in `.agents/skills/editorial-explainer-video/` so any future PDF, academic paper, or book chapter can be turned into a consistent explainer video.

---

## Creative & Technical Direction

- **Visual System**: Warm Risograph Sandstone (`#F3EAD8`), Deep Editorial Ink (`#1E242B`), Retro Teal (`#2A8C82`), Terracotta (`#E05A47`), and Marigold (`#E8A838`)
- **Typography (Strict 2-Font Pairing)**: `Fraunces` (Display + Italic) & `Plus Jakarta Sans` (Tabular Numerals + Labels)
- **Illustration Style**: Hand-inked **Editorial Ink & Wash** (*The New Yorker × NYT*) with ~5fps analog line boil and loose offset watercolor washes
- **Magnitude Encoding**: Every displayed metric physically drives bar thickness, circle radius, numeral scale, and ink saturation
- **Voiceover**: Local **Kokoro-82M ONNX** blended narrator (`65% am_fenrir + 35% am_puck`), synthesized phrase-by-phrase with dynamic pacing and mastered via FFmpeg (`-16 LUFS`)
- **Script Arc ("The Counter-Intuitive Hook" — 7 Slides, ~78.5s)**:
  1. Cold Open (`33 yrs · 37,761 people · 137 studies · 34% broke up`)
  2. Surprise 1 — Personality & Everyday Fights Barely Register (`Big Five |d| ≤ 0.09`, `Conflict +0.16`)
  3. Surprise 2 — Doubt Is 4.2× Stronger Than Fights (`Ambivalence +0.67`, `Alternatives +0.57`)
  4. Surprise 3 — The Bond Beats Satisfaction (`Positive Illusions −0.99`, `Commitment −0.80`, `Love −0.77`, `IOS −0.70`, `Satisfaction −0.52`)
  5. Surprise 4 — Your Circle Rivals Satisfaction (`Network Support −0.50` vs `Network Overlap −0.15 ns`)
  6. The Twist — Only the Leaver Signals It (`Stayers ≈ Left Behind` vs `Leaver's commitment drop`)
  7. Closing — Time Lowers the Odds (`45.1% → 25.9%`, `R² = 0.593`) + 3 Proportional Pillars

---

## Project Structure

```text
├── .agents/skills/editorial-explainer-video/   # Reusable Antigravity Agent Skill + Kokoro TTS script
├── relationship-explainer/                     # Remotion 4 project (16:9 + 9:16 compositions)
│   ├── public/audio/                           # 7 mastered Kokoro-82M MP3 narration tracks
│   └── src/
│       ├── theme.ts                            # Palette, 2-font loader & magnitude scaling engine
│       ├── data/paperData.ts                   # Verified Table 1–4 data from Le et al. (2010)
│       ├── components/                         # Vox primitives & Ink & Wash SVG illustrations
│       └── scenes/                             # 7 responsive scenes (1920x1080 & 1080x1920)
├── out/                                        # Rendered 16:9 and 9:16 MP4 videos
├── design-proposals.html                       # Interactive 4-direction design exploration deck
├── illustration-styles-proposal.html           # Interactive 6-style illustration comparison deck
└── script-proposals.html                       # Interactive 4-script storyboard + verified fact ledger
```

---

## Running Locally

```bash
cd relationship-explainer
npm install
npm run dev          # Launch Remotion Studio at http://localhost:3000
npm run lint         # Run ESLint + TypeScript typecheck
```

### Rendering MP4s

```bash
cd relationship-explainer
npx remotion render RelationshipExplainer-16x9 ../out/relationship-explainer-16x9.mp4
npx remotion render RelationshipExplainer-9x16 ../out/relationship-explainer-9x16.mp4
```

### Reusing the Skill on a New Paper or Book

Install `.agents/skills/editorial-explainer-video/` into your global Antigravity skills folder (`~/.gemini/antigravity-cli/skills/` or `~/.gemini/config/skills/`), then ask your agent to animate any PDF or book chapter using the `editorial-explainer-video` skill.
