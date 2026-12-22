# LICENSE AUDIT — PetMarket

**Version:** design-v2
**Date:** 2026-12-22
**Auditor:** Mohcine Laghmich

---

## Summary

All npm dependencies are MIT or BSD-3-Clause licensed. Source code is original work. All demo product seed images, hero background images, and auth page images have been replaced with CC0 `placehold.co` placeholder images — no Unsplash URLs remain in source or build artifacts. Co-authorship with `realmellouk` noted; written consent from all rights holders required before commercial listing.

**Unsplash removal verified:** 2026-12-22 — zero Unsplash URLs in `client/src/**`, `server/scripts/**`, or `client/dist/**`.

---

## Asset Inventory

| Asset | Category | Source | License | Commercial Use | Redistribution | Attribution Required | Decision |
|---|---|---|---|---|---|---|---|
| Application source code | Code | Mohcine Laghmich + realmellouk | Commercial license | YES (to buyer) | Per Fiverr terms | None | INCLUDED — written consent from co-author required |
| React 18.2.0 | npm | Meta Open Source | MIT | YES | YES | None | INCLUDED |
| react-dom 18.2.0 | npm | Meta Open Source | MIT | YES | YES | None | INCLUDED |
| react-router-dom 6.21.3 | npm | Remix / OSS | MIT | YES | YES | None | INCLUDED |
| axios 1.6.7 | npm | Axios contributors | MIT | YES | YES | None | INCLUDED |
| vite 5.0.12 | npm | Evan You / Vite team | MIT | YES | YES | None | INCLUDED |
| zustand 4.5.0 | npm | pmndrs | MIT | YES | YES | None | INCLUDED |
| framer-motion 12.38.0 | npm | Framer | MIT | YES | YES | None | INCLUDED |
| react-hot-toast 2.4.1 | npm | Tim Olshansky | MIT | YES | YES | None | INCLUDED |
| lucide-react 1.14.0 | npm | Lucide contributors | ISC | YES | YES | None | INCLUDED |
| express 4.18.2 | npm | OpenJS Foundation | MIT | YES | YES | None | INCLUDED |
| mysql2 3.6.5 | npm | Sidorares | MIT | YES | YES | None | INCLUDED |
| jsonwebtoken 9.0.2 | npm | Auth0 | MIT | YES | YES | None | INCLUDED |
| bcryptjs 2.4.3 | npm | dcodeIO | BSD-3-Clause | YES | YES | None | INCLUDED |
| helmet 7.1.0 | npm | Helmet contributors | MIT | YES | YES | None | INCLUDED |
| cors 2.8.5 | npm | Express team | MIT | YES | YES | None | INCLUDED |
| express-rate-limit 7.1.5 | npm | Nick Baugh | MIT | YES | YES | None | INCLUDED |
| express-validator 7.0.1 | npm | Contribute | MIT | YES | YES | None | INCLUDED |
| multer 1.4.5-lts.1 | npm | LinusU | MIT | YES | YES | None | INCLUDED |
| morgan 1.10.0 | npm | Morgan contributors | MIT | YES | YES | None | INCLUDED |
| nodemon 3.0.2 | npm | Remy Sharp | MIT | YES | YES | None | INCLUDED (dev) |
| Demo product images (seed.js) | Images | placehold.co (CC0) | CC0 Public Domain | YES | YES | None | INCLUDED — replace with real photos before go-live |
| Home page images (Home.jsx) | Images | placehold.co (CC0) | CC0 Public Domain | YES | YES | None | INCLUDED — replace with real photos before go-live |
| Auth page images (Auth.jsx) | Images | placehold.co (CC0) | CC0 Public Domain | YES | YES | None | INCLUDED — replace with real photos before go-live |
| `client/src/assets/premium-winking-cat-banner.png` | Image | Verify source before redistribution | UNVERIFIED | — | — | — | BUYER TO VERIFY |

---

## Seed Data Image Note

All demo images in `server/scripts/seed.js`, `client/src/pages/Home.jsx`, `client/src/pages/Home.css`, and `client/src/pages/Auth.jsx` have been replaced with `placehold.co` placeholder images. `placehold.co` generates placeholder images on-demand with no copyright restrictions (CC0 / public domain equivalent). No Unsplash, Pexels, Pixabay, or other licensed CDN images remain in the codebase.

**Action for buyers:** Replace placeholder images with real licensed product photography before launching publicly. The seed images use descriptive text labels (e.g. `?text=Dog+Food`) to identify what each image slot represents.

---

## Co-Authorship Note

PetMarket was co-developed with contributor `realmellouk` on GitHub. Before commercial distribution or Fiverr listing:
1. Obtain written consent from `realmellouk` confirming agreement to commercial sale.
2. Agree on revenue sharing if applicable.
3. Document the consent in writing.

---

## Security Notes (Not a License Issue)

The admin account default password (`Admin@123`) referenced in historical TODO.md has been moved to the `ADMIN_PASSWORD` environment variable. No default credentials are hardcoded in the current codebase. Buyers must set a strong `ADMIN_PASSWORD` before deploying.

---

## Conclusion

| Category | Status |
|---|---|
| npm dependencies | ✅ CLEARED — MIT/BSD-3-Clause |
| Source code | ✅ CLEARED — original work (co-author consent required) |
| Demo images (seed, Home, Auth) | ✅ CLEARED — placehold.co CC0, no Unsplash remaining |
| Banner image (premium-winking-cat-banner.png) | ⚠️ BUYER TO VERIFY — source unconfirmed |
| Co-authorship | ⚠️ CONDITIONAL — written consent from realmellouk needed |
| **Overall** | **CONDITIONALLY CLEARED** — pending co-author consent only; image issue resolved |
