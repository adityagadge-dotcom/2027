# BACCHA — MY FAVOURITE PART OF 2027 ❤️

A personalised New Year 2027 digital scrapbook, interactive memory timeline, everlasting flower garden, and six-chapter love story made for Rishim.

## 1. Adding Your Real Photographs & Song

Place your personal files directly into `/public/assets/` using these exact filenames:

```
public/assets/
├── couple-01.jpg          # Couple photo 1 (Chapter 04 Polaroid)
├── couple-02.jpg          # Couple photo 2 (Chapter 04 Polaroid)
├── rishim-childhood.jpg   # Childhood photo with her father (Chapter 04)
├── ganpati-bappa.jpg      # Rishim with Ganpati Bappa (Chapter 04)
├── cheru.jpg              # Cheru — Rishu's little sister (Chapter 04)
├── shubman-bus-ad.jpg     # Secret Shubman Gill bus ad photo (Chapter 03)
└── night-changes.mp3      # Night Changes — One Direction (Floating Music Player)
```

No code edits are needed—once those files exist in `public/assets/`, they replace the styled placeholders automatically. Original photographs are framed respectfully with an uncropped fullscreen lightbox on tap.

## 2. Optional Private Access Gate

By default, Rishim opens directly into **Chapter 01: Opening Letter & Universe**.
If you want to require a secret passphrase first, open `src/data/storyContent.ts` and change:

```ts
accessGate: {
  requirePasscode: true,
  ...
}
```

## 3. Local Development & Testing

```bash
npm install
npm run dev
npm run lint
npm test
npm run build
```

## 4. Deploying to Vercel

1. Push this project to a private GitHub repository (or run `npx vercel`).
2. Import the repository in [Vercel](https://vercel.com).
3. Vercel automatically detects `vercel.json` and Vite (`npm run build` → `dist/`).
4. Deploy and share the private link with Rishim.
