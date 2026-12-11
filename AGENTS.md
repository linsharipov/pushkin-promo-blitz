# Project architecture

- Keep performance-specific ticket URLs in the shared show data because repeated titles have distinct performances; use cover fitting with per-show focal positions in shared show data so faces stay visible on every card without empty image-area bands.

- Store uploaded images as real files under `src/assets` and import their Vite URLs directly; never create asset JSON pointers, because self-hosted deployments must serve images without Lovable infrastructure.
- Show data lives in `src/components/promo/shows.ts` (show info + per-performance list); every section derives visibility from `upcoming(now)` so passed performances and empty blocks vanish without date-specific flags.
- Missing photos (snow globe, Figaro, Letter) are picked up via `import.meta.glob` by filename, so adding the file to `src/assets` swaps the placeholder with no code change.
