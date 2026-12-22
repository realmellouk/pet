# LICENSE AUDIT — PetMarket

**Version:** design-v2
**Date:** 2026-12-22
**Auditor:** Mohcine Laghmich

---

## Summary

All npm dependencies are MIT or BSD-3-Clause licensed. Source code is original work. Demo product seed data references Unsplash CDN image URLs — buyers must replace with their own licensed product images before commercial use. Co-authorship with `realmellouk` noted; written consent from all rights holders required before commercial listing.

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
| Demo product images (seed.js) | Images | Unsplash CDN URLs | Unsplash License | Display: YES | Redistribution in template: UNVERIFIED | Varies | BUYER TO REPLACE — see note |
| `client/src/assets/premium-winking-cat-banner.png` | Image | Verify source before redistribution | UNVERIFIED | — | — | — | BUYER TO VERIFY |

---

## Seed Data Image Note

The demo seed script (`server/scripts/seed.js`) generates 20 sample products with image URLs pointing to the Unsplash CDN (`images.unsplash.com`). The [Unsplash License](https://unsplash.com/license) permits use in products and services but does not permit redistribution of photos in a "competing service" or as a template image collection.

**Action required:** Buyers must replace all demo product images with their own licensed product photography before distributing or deploying the platform commercially. The seed data is for local development only and should not be used in production.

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
| Demo images (seed) | ⚠️ BUYER TO REPLACE — Unsplash redistribution unverified |
| Banner image | ⚠️ BUYER TO VERIFY — source unconfirmed |
| Co-authorship | ⚠️ CONDITIONAL — written consent from realmellouk needed |
| **Overall** | **CONDITIONALLY CLEARED** — pending co-author consent and image replacement |
