# AgriLink — Smart Agriculture & Market Access Platform
AgriLink is an academic full-stack capstone MVP connecting farmers with produce buyers and providing agricultural learning resources.
## Implemented MVP
- JWT registration/login with FARMER, BUYER, EXTENSION_OFFICER and ADMIN roles; bcrypt password hashing.
- Farmer produce listings: create, browse, search/filter, edit and delete with owner/admin checks.
- Buyer enquiries with PENDING, ACCEPTED, DECLINED and COMPLETED lifecycle.
- Extension-officer resources, aggregated asking-price insights and administrator overview/user/moderation API.
- Responsive React interface, SQLite + Prisma database and demo seed data.
## Stack
React 18, TypeScript, Vite; NestJS 10; Prisma ORM; SQLite for local evaluation; JWT and bcrypt.
## Requirements
Node.js 20+ and npm 10+.
## Quick start (Windows Git Bash)
```bash
git clone https://github.com/Afandi-sys-sys/agrilink-platform.git
cd agrilink-platform
git checkout feature/agrilink-mvp
cp .env.example server/.env
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```
Frontend: http://localhost:5173. API: http://localhost:3000/api.
If already cloned, switch to the branch and run `git pull origin feature/agrilink-mvp`.
## Demo accounts
All demo accounts use password `AgriLinkDemo123!`: admin@agrilink.local, farmer@agrilink.local, buyer@agrilink.local, extension@agrilink.local.
These are local demonstration credentials only. Change credentials and JWT_SECRET before deployment. Seeded listings are illustrative, not live market offers or verified market prices.
## API routes
| Method | Route | Access |
|---|---|---|
| GET | /api/health | Public |
| POST | /api/auth/register, /api/auth/login | Public |
| GET | /api/produce, /api/produce/:id | Public |
| POST/PATCH/DELETE | /api/produce | Farmer/Admin; update/delete owner/Admin |
| POST | /api/enquiries/:produceId | Buyer |
| GET | /api/enquiries/mine | Authenticated |
| PATCH | /api/enquiries/:id/status | Listing farmer/Admin |
| GET/POST | /api/articles | Public / Extension officer/Admin |
| GET | /api/insights/prices | Public; aggregates active listing asking prices by crop/county/unit |
| GET | /api/admin/overview, /api/admin/users | Admin |
| DELETE | /api/admin/produce/:id | Admin |
## Documentation
- [Requirements](docs/REQUIREMENTS.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [API reference](docs/API.md)
- [Test and acceptance plan](docs/TEST-PLAN.md)
- [User guide](docs/USER-GUIDE.md)
- [Capstone final report draft](docs/FINAL-REPORT.md)
## Important notes
- Public registration creates farmer or buyer accounts only; privileged accounts must be provisioned by an administrator.
- SQLite is used for a zero-service local demo. Production should use PostgreSQL, migrations, HTTPS, rate limiting, backups and secure secrets.
- Asking prices are user-entered listing prices, not official market-price data. The MVP does not process payments or guarantee transactions.
- Do not enter sensitive exact farm/home coordinates into public listings.
## Status
Implementation is on `feature/agrilink-mvp`. Run the build and acceptance checks before submission; unexecuted checks must not be reported as passing.