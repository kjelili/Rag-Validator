# RAG Truth Validator – Demo Video (Remotion)

This folder contains the **Remotion** project used to generate the **promotional demo video** for RAG Truth Validator™ (advertisement only). It is intended to be used **after** the main app has been built, tested, and verified.

## Prerequisites

- **Node.js** 18+
- **ffmpeg** (for rendering video/audio)
- Optional: **ELEVEN_LABS_API_KEY** for AI voiceover (see Remotion docs)

## Setup

```bash
cd remotion
npm install
```

## Development

```bash
npm start
```

Opens Remotion Studio so you can preview and edit the composition.

## Render the demo video

```bash
npm run render
```

Or with custom props:

```bash
npx remotion render src/index.ts RAGValidatorDemo out/demo.mp4 --props='{"theme":"dark","durationSeconds":60}'
```

Output is written to `remotion/out/demo.mp4`.

## Composition

- **ID**: `RAGValidatorDemo`
- **Default duration**: 90 seconds (configurable via `durationSeconds` prop)
- **Resolution**: 1920×1080, 30 fps
- **Scenes**: Intro (product name + tagline) with fade-in and title motion

## Props (Zod schema)

- `tagline` – e.g. "If it's not grounded, it's not allowed."
- `productName` – e.g. "RAG Truth Validator™"
- `theme` – `"light"` | `"dark"`
- `durationSeconds` – 30–120

## Rules (from .cursor/rules/remotion.mdc)

- No `Math.random()` or `Date.now()` in render
- No network calls during render
- All variable data via props or precomputed assets
- Use `useCurrentFrame`, `useVideoConfig`, `interpolate` with clamp
- Schema-driven props; `calculateMetadata` for duration

## Extending

To add more scenes (e.g. features, CTA), add components under `src/compositions/rag-validator-demo/scenes/` and reference them in `Main.tsx` via `<Sequence>`.
