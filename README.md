# AgriLink — Smart Agriculture & Market Access Platform

AgriLink is a full-stack agricultural marketplace MVP that connects farmers with produce buyers and provides agricultural learning resources.

[![Live frontend](https://img.shields.io/badge/Frontend-Live-brightgreen)](https://agrilink-platform-wheat.vercel.app/)
[![Backend API](https://img.shields.io/badge/Backend-Render-blue)](https://agrilink-platform-j8jy.onrender.com/api)
[![Database](https://img.shields.io/badge/Database-Neon%20PostgreSQL-0080FF)](https://neon.tech/)

## Live application

| Component | URL |
|---|---|
| Web application | https://agrilink-platform-wheat.vercel.app/ |
| Backend API | https://agrilink-platform-j8jy.onrender.com/api |
| API health endpoint | https://agrilink-platform-j8jy.onrender.com/api/health |

The frontend is hosted on Vercel, the NestJS API on Render, and the production database on Neon PostgreSQL. A free Render service may take a short time to wake after inactivity.

## Screenshots

The screenshots below are the planned evidence gallery for the deployed application. Add real screenshots captured from the live application to the paths shown. 

### 1. Home page and produce marketplace

![AgriLink home page and produce marketplace]
<img width="1366" height="606" alt="image" src="https://github.com/user-attachments/assets/59d21ed6-0775-4008-8536-50cb5876b5fe" />


### 2. Farmer dashboard and produce listing

![AgriLink farmer dashboard and produce listing]                                                                                      <img width="1366" height="612" alt="image" src="https://github.com/user-attachments/assets/376e3a6a-eaac-46d5-a8d5-27bcf6ac38bd" />
<img width="693" height="597" alt="image" src="https://github.com/user-attachments/assets/b324e629-4c6b-4b9e-8ec8-9346abb61392" />



### 3. Buyer enquiries

![AgriLink buyer enquiries]
<img width="1356" height="610" alt="image" src="https://github.com/user-attachments/assets/bd02d9a5-e336-4fee-8ed6-2ae7f309757f" />


### 4. Agricultural learning hub

![AgriLink agricultural learning hub]
<img width="1363" height="608" alt="image" src="https://github.com/user-attachments/assets/f8181d88-6d3f-4f68-97b3-9dc0204faeec" />
<img width="1366" height="608" alt="image" src="https://github.com/user-attachments/assets/55101adf-c86f-470d-bcc6-b48a9179fd52" />



## Features

- Account registration and JWT login with bcrypt password hashing.
- Role-based access for FARMER, BUYER, EXTENSION_OFFICER and ADMIN.
- Farmer produce listings: create, browse, search/filter, edit and delete, with ownership checks.
- Buyer enquiries with PENDING, ACCEPTED, DECLINED and COMPLETED statuses.
- Extension-officer agricultural learning articles.
- Asking-price insights aggregated from active user listings (not official market-price data).
- Admin overview, user listing and produce moderation endpoints.
- Responsive React interface.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Backend | NestJS 10, TypeScript |
| Database | PostgreSQL (Neon) |
| ORM | Prisma 6 |
| Authentication | JWT, bcryptjs |
| Validation | class-validator, class-transformer |
| Tests | Vitest |
| Hosting | Vercel (frontend), Render (API), Neon (database) |
| CI | GitHub Actions |

## Repository structure

```text
client/                 React + Vite frontend
server/                 NestJS API
server/prisma/          Prisma schema and seed
server/src/             API modules and unit tests
docs/                   Requirements, architecture, API and user guides
docs/screenshots/       Application screenshots for this README
.github/workflows/      Continuous integration
```

## Requirements

- Node.js 20 or later
- npm 10 or later
- A PostgreSQL database for local development (Neon is suitable)

## Local setup

1. Clone the repository and use the deployment branch:

```bash
git clone https://github.com/Afandi-sys-sys/agrilink-platform.git
cd agrilink-platform
git checkout feature/production-deployment
npm install
```

2. Create the backend environment file:

```bash
cp .env.example server/.env
```

3. Edit `server/.env` and set real PostgreSQL connection strings and a strong JWT secret. Use the pooled Neon connection for `DATABASE_URL` and the direct connection for `DIRECT_URL`. Never commit `.env` or share its values.

4. Generate Prisma Client, apply the schema to your development database, seed demo data, and start both apps:

```bash
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:3000/api

For a production database, use migrations and a reviewed deployment process rather than casually running schema changes against live data.

## Environment variables

The root `.env.example` documents the required variables. The backend reads `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET` and `PORT`. The Vite frontend reads `VITE_API_URL`; set it to the API base URL including `/api`.

## Demo accounts

The seed script creates local demonstration accounts:

| Role | Email |
|---|---|
| Admin | admin@agrilink.local |
| Farmer | farmer@agrilink.local |
| Buyer | buyer@agrilink.local |
| Extension officer | extension@agrilink.local |

Seed password: `AgriLinkDemo123!`

These credentials are for controlled demonstration only. Do not use them as production credentials. Change the JWT secret and remove or rotate demo accounts before real-world use. Seeded listings and asking prices are illustrative.

## API overview

| Method | Route | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/auth/register`, `/api/auth/login` | Public |
| GET | `/api/produce`, `/api/produce/:id` | Public |
| POST/PATCH/DELETE | `/api/produce` | Farmer/Admin; owner or Admin for edits/deletes |
| POST | `/api/enquiries/:produceId` | Buyer |
| GET | `/api/enquiries/mine` | Authenticated |
| PATCH | `/api/enquiries/:id/status` | Listing farmer/Admin |
| GET/POST | `/api/articles` | Public / Extension officer or Admin |
| GET | `/api/insights/prices` | Public |
| GET | `/api/admin/overview`, `/api/admin/users` | Admin |
| DELETE | `/api/admin/produce/:id` | Admin |

See [docs/API.md](docs/API.md) for details.

## Testing and quality checks

Run the backend unit tests and production builds:

```bash
npm test
npm run build
```

The current automated Vitest suite covers key domain authorization and enquiry workflow rules. Before submission, also perform the live acceptance checks in [docs/TEST-PLAN.md](docs/TEST-PLAN.md), including registration/login, farmer listing creation, buyer enquiry submission, role restrictions and persistence after a refresh. Do not describe manual checks as automated end-to-end tests.

GitHub Actions runs the automated test and build checks for pushes and pull requests.

## Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [API reference](docs/API.md)
- [Test and acceptance plan](docs/TEST-PLAN.md)
- [User guide](docs/USER-GUIDE.md)


## Limitations and responsible use

- This is an academic MVP, not a verified commodity exchange.
- Asking prices are user-entered listing prices, not official or independently verified market prices.
- The application does not process payments or guarantee fulfilment of transactions.
- Avoid publishing precise farm or home coordinates.
- A production rollout should add rate limiting, stronger audit logging, monitored backups, managed secrets, and a reviewed migration strategy.

## Deployment configuration

- **Vercel root directory:** `client`; build command `npm run build`; output directory `dist`.
- **Vercel environment:** `VITE_API_URL=https://agrilink-platform-j8jy.onrender.com/api`.
- **Render service root:** repository root; build command `npm install && npm run db:generate -w server && npm run build -w server`; start command `cd server && node dist/src/main.js`.
- **Render secrets:** `DATABASE_URL`, `DIRECT_URL`, and a strong `JWT_SECRET`; configure `PORT` only if required by the hosting platform.
=======
## Important notes
- Public registration creates farmer or buyer accounts only; privileged accounts must be provisioned by an administrator.
- SQLite is used for a zero-service local demo. Production should use PostgreSQL, migrations, HTTPS, rate limiting, backups and secure secrets.
- Asking prices are user-entered listing prices, not official market-price data. The MVP does not process payments or guarantee transactions.
- Do not enter sensitive exact farm/home coordinates into public listings.
## Status
Implementation is on `feature/agrilink-mvp`. Run the build and acceptance checks before submission; unexecuted checks must not be reported as passing.

