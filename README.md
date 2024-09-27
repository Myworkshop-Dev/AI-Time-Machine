# AI Time Machine

Type the start of a sentence and watch language models from different years
finish it, side by side. Everything runs in the browser, so no server and no
API key are needed.

The app is made for the classroom: students can see with their own eyes how
much text generation improved from one model generation to the next.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in the browser.

To make a production build:

```bash
npm run build
npm run preview
```

## How it works

- Each model runs in its own Web Worker (`src/worker.ts`), so the page never
  freezes while a model is thinking.
- Models are downloaded from the Hugging Face Hub with transformers.js and
  cached by the browser. The first load is slow, later loads are fast.
- The `useModels` hook (`src/hooks/useModel.ts`) keeps the state of every
  model and runs them one after another to save memory.
- Tokens are streamed to the card as they are generated.

## Adding a model

All models live in `src/models.ts`. Add one entry to the `MODELS` array and
the app picks it up. The model must have ONNX weights on the Hugging Face Hub.

Preset prompts and the history timeline are in the same file.

## Presentation mode

Click **Presentation** in the header to go full screen with large text for a
projector. Press `Esc` to leave.

Tip: click **Load all models** before the lesson starts, so the downloads are
already cached when the students arrive.

## Browser support

The app uses WebGPU when the browser supports it and falls back to WASM when
it does not. WASM works everywhere but is slower.

## Troubleshooting

- **A model does not download**: check the internet connection and reload.
- **Out of memory**: close other tabs, or remove the largest model from
  `src/models.ts`.
- **Slow answers**: lower the answer length in the settings panel.

## Tech stack

React, TypeScript, Vite, Tailwind CSS and transformers.js.
