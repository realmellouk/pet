# PetMarket — Setup Checklist

Complete these steps before running the application locally or deploying to production.

---

## Local Development Setup

**Step 1 — Create environment file**
```bash
cp .env.example server/.env
```
Open `server/.env` and fill in all required values:
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` — your local MySQL credentials
- `JWT_SECRET` — generate with: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
- `JWT_EXPIRES_IN` — default `7d`
- `CLIENT_URL` — `http://localhost:5173`

**Step 2 — Set up the database**
```bash
# Create the database in MySQL
mysql -u root -p -e "CREATE DATABASE petmarket;"

# Apply the schema (creates all tables + default categories)
mysql -u root -p petmarket < database/schema.sql
```

**Step 3 — Install dependencies and start**
```bash
# Backend
cd server && npm install && npm run dev

# Frontend (new terminal)
cd client && npm install && npm run dev
```

**Step 4 — (Optional) Seed demo data**
```bash
cd server && npm run seed
```
This creates 2 sellers, 1 buyer, 20 products, and 10 reviews using safe fictional data.

**Step 5 — Admin account**
The admin account is created automatically in development mode if `ADMIN_EMAIL`, `ADMIN_NAME`,
and `ADMIN_PASSWORD` are set in `server/.env`. See `server/app.js` → `ensureDefaultAdmin()`.

Set a strong `ADMIN_PASSWORD` (12+ chars, uppercase + lowercase + digit + special character).

---

## Production Deployment

**Step 1 — Provision a cloud MySQL database**
- Recommended: PlanetScale, Railway, Aiven, or DigitalOcean Managed MySQL
- Enable SSL: set `DB_SSL=true` for cloud databases

**Step 2 — Set environment variables on Vercel**
Add all variables from `.env.example`. Use a cryptographically random 64-char `JWT_SECRET`.
Set `NODE_ENV=production` and `CLIENT_URL` to your Vercel frontend domain.

**Step 3 — Apply schema to production DB**
```bash
mysql -h <host> -u <user> -p <dbname> < database/schema.sql
```

**Step 4 — Deploy**
```bash
vercel --prod
```

**Step 5 — File uploads on Vercel (important)**
Vercel's serverless filesystem is ephemeral — uploaded files are lost on redeploy.
For production, replace local Multer storage with Cloudinary or AWS S3.
See `COMMERCIAL-PACKAGE.md` for integration guidance.

---

## Verification Checklist

- [ ] `GET /api/health` returns `{"status":"ok","timestamp":"..."}`
- [ ] Buyer registration succeeds
- [ ] Seller registration is pending admin approval
- [ ] Admin login works and `/admin` dashboard loads
- [ ] Seller can create a product visible in catalog
- [ ] Buyer can add to cart and place an order
- [ ] Order appears in seller's orders and admin's order list
