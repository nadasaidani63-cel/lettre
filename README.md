# Heart Whisper Scrapbook (Nada ♡ Wyssem)

A small **private** anniversary scrapbook website (static, no backend).

## Run locally

Using npm:
1) Install dependencies
- `npm install`

2) Start dev server
- `npm run dev`

3) Build for production
- `npm run build`

4) Preview the build
- `npm run preview`

> If you prefer pnpm or yarn, you can use them too.

## Where to edit the content (MOST IMPORTANT)

All text and data lives in:
- `src/data/content.ts`

You can edit:
- Names, anniversary date, number of years
- Passcode (set to `""` to disable)
- Chapter texts
- Love letter
- Coupons
- Quiz questions

## Add your photos

Put your images here:
- `public/photos/`

Then list them inside:
- `src/data/content.ts` → `photos: [...]`

Example:
```ts
photos: [
  { src: "/photos/01.jpg", caption: "Our favorite memory 💗" },
  { src: "/photos/02.jpg", caption: "That day you made me laugh so hard" },
]
```

## Deploy (static)

Any static hosting works (Vercel / Netlify / GitHub Pages).

Build output is in:
- `dist/`

## Notes

- Coupons are saved on the device using `localStorage` (redeemed stays redeemed on that device).
- This project is meant to stay private. Avoid putting real secrets in the code if you plan to publish it publicly.
