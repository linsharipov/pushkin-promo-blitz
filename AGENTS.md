# Project architecture

- Keep performance-specific ticket URLs in the shared show data because repeated titles have distinct performances; use cover fitting with per-show focal positions in shared show data so faces stay visible on every card without empty image-area bands.

- Store uploaded images as real files under `src/assets` and import their Vite URLs directly; never create asset JSON pointers, because self-hosted deployments must serve images without Lovable infrastructure.
- Show data lives in `src/components/promo/shows.ts` (show info + per-performance list); every section derives visibility from `upcoming(now)` so passed performances and empty blocks vanish without date-specific flags.
- Active photos use explicit WebP imports and intrinsic dimensions in shared show data; replace the same-named file and update dimensions when its shape changes, preserving per-show crop positions. Keep WebP quality near 80 and maximum long sides of 1600 px (1200 px for the transparent snow globe) to reduce transfer size.
- Performance-specific badges override show badges only where supplied, so the final Krause session can differ without changing other performances.
- Reuse the map URL helper for branch ticket-area directions and practical venue cards so both lead to the same address.
- Give replacement hero images a new descriptive filename and update the explicit import so already-open previews cannot reuse the prior image URL.
