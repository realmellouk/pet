# PetMarket — Commercial Package Documentation

## Product Summary

**PetMarket** is a full-stack, multi-vendor pet supplies marketplace built with React 18, Node.js/Express, and MySQL. It includes three user roles (buyer, seller, admin), complete e-commerce flows, and a modern natural-green design system.

**Category:** Full-Stack Web Application / Marketplace Source Code
**Target platform:** CodeCanyon (or direct sale)
**Suggested price:** $49–$79 (Regular License)

---

## Target Customer Profile

- Entrepreneurs building a pet-focused e-commerce marketplace
- Developers who want a solid multi-vendor boilerplate to customize
- Agencies building a marketplace for a client
- Students learning full-stack development patterns

---

## Key Selling Points

1. **Complete multi-vendor architecture** — buyer, seller, and admin roles fully implemented, not just a template
2. **Modern React 18 + Vite** — fast builds, lazy loading, Zustand for cart state
3. **Natural, premium design** — Fraunces + DM Sans typography, sage/terracotta color palette
4. **Vercel-ready** — `api/index.js` serverless entry, `vercel.json` routing config included
5. **Security-first** — JWT, bcrypt, Helmet, rate limiting, role-based access, parameterized queries
6. **Seller approval workflow** — admin must approve sellers before they can list products
7. **Full CRUD product management** — sellers can add/edit products with up to 6 images
8. **Real order management** — order lifecycle from pending to delivered
9. **Review system** — buyers can leave star ratings and text reviews
10. **Profile management** — name, avatar, password change for all users

---

## Feature List

### Buyer
- Home page with featured products, animal-type showcase, stats, trust badges
- Product catalog with real-time search, filters (category, pet type, price range, rating), sort, pagination
- Product detail with image gallery, star ratings, reviews
- Persistent cart with quantity management
- Order placement with shipping details
- Order history with item detail view
- Profile page — name, avatar, password change

### Seller
- Seller dashboard: stats (active products, revenue, orders)
- Add/edit/delete products with up to 6 images, compare price, stock
- Order management — view and update order status
- Pending approval notice for new sellers

### Admin
- Dashboard stats: revenue, users, orders, products
- User management: approve/reject sellers, ban/unban users
- Order management: full history with status
- Product oversight

---

## Technology Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18, Vite 5 |
| Routing | React Router v6 |
| State | Zustand (cart), Context API (auth) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Notifications | React Hot Toast |
| Backend | Node.js 18+, Express 4 |
| Database | MySQL 8 (raw SQL, mysql2/promise) |
| Auth | JWT (HS256), bcrypt (cost 12) |
| Security | Helmet, CORS, rate limiting, parameterized queries |
| File uploads | Multer (local disk, Vercel /tmp) |
| Deployment | Vercel (serverless) |

---

## What's Included

- Complete React frontend source code
- Node.js/Express backend source code
- Vercel serverless entry point (`api/index.js`)
- MySQL schema + seed data (`database/schema.sql`)
- Root-level `.env.example` and `server/.env.example`
- `vercel.json` deployment configuration
- Comprehensive `README.md` with setup + deployment guide

---

## Installation

**Prerequisites:** Node.js 18+, MySQL 8+, npm

1. Import `database/schema.sql`
2. Copy `server/.env.example` → `server/.env`, fill in credentials
3. `cd server && npm install && npm run dev`
4. `cd ../client && npm install && npm run dev`
5. Admin account created automatically on first dev startup (configure via `ADMIN_EMAIL`/`ADMIN_PASSWORD` env vars)

**Deployment:** Push to GitHub, import on Vercel, set environment variables in dashboard. Full guide in `README.md`.

---

## Security Summary

- Passwords hashed with bcrypt cost factor 12
- JWT authentication with configurable expiry
- Password change requires current password verification
- Helmet.js security headers on all responses
- CORS restricted to configured client origin
- Rate limiting: 200 req/15min API, 20 req/15min auth
- Parameterized SQL queries throughout
- Role-based access control middleware
- Admin credential in environment variables (not hardcoded)
- `.env` excluded from git via `.gitignore`

---

## Known Limitations

- File uploads use local disk (Multer) — buyer should switch to Cloudinary/S3 for production
- Payment method is Cash on Delivery only — no Stripe integration included
- No email notifications (order confirmation, seller approval)
- Product images are stored relative to server root — not suitable for serverless scaling without CDN migration
- Admin auto-seed only runs in development mode; production requires a manual INSERT or separate setup script

---

## License

MIT License — buyer receives full source code with no ongoing fees.

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@petmarket.com | Configured via `ADMIN_PASSWORD` env var |
| Live demo | [petmarket-steel.vercel.app](https://petmarket-steel.vercel.app) | Register to explore buyer/seller flows |

---

## Suggested CodeCanyon Package

**Package:** Regular License — $59
- Full source code
- 1-year free updates
- 6 months support

**Extended License:** $299
- Full source code for SaaS use
- 1-year free updates
- 6 months support

---

## Suggested Fiverr Gig Structure

**Basic ($50):** Source code delivery + README setup guide
**Standard ($100):** Source code + 1-hour setup call + customized branding colors
**Premium ($200):** Source code + full deployment on buyer's Vercel + branding + demo data setup
