# DIN-style fonts, white footer logo, new snow globe

## 1. Fonts in the style of DIN Pro
DIN Pro is a paid font, so it can't be loaded for free. Two ways to do it:
- **Chosen:** a free font that looks like DIN and supports Russian letters: **Roboto Condensed** for headings and **Roboto** for body text. Both load from Google Fonts. Headings become upright, strict and slightly condensed, like on teatrpushkin.ru, in place of the current serif.

Wherever headings are currently italic, they become upright, because DIN has no elegant italic.

## 2. White footer logo
Make the footer logo white, the same way it's done in the header.

## 3. New snow globe picture
- Replace the current picture with the new globe on a burgundy base. It has a transparent background, so it will sit on the dark blue without a frame or a fade.
- Remove the edge fade, which is no longer needed, and trim the empty margins around the picture.
- Check how it looks on desktop and phone.

## Technical details
- `src/routes/__root.tsx`: Google Fonts link → `Roboto+Condensed:wght@500;600;700` + `Roboto:wght@400;500;700`.
- `src/styles.css`: `--font-display`, `--font-sans`; add uppercase/letter-spacing for headings only where it looks good.
- `Footer.tsx`: `<Logo invert />`.
- `src/assets/snow-globe.png` (cropped with `getbbox`), delete `snow-globe.jpg`; remove `mask-image` in `SnowGlobe.tsx`.
- Update memory: design fonts.
