# AgriLink — Smart Agriculture & Market Access Platform

AgriLink is a full-stack agricultural marketplace that connects farmers with produce buyers and provides agricultural learning resources. It helps farmers advertise available produce, enables buyers to make enquiries, and gives users access to agricultural educational content.

[![Frontend](https://img.shields.io/badge/Frontend-Vercel-brightgreen)](https://agrilink-platform-wheat.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Render-blue)](https://agrilink-platform-j8jy.onrender.com/api)
[![Database](https://img.shields.io/badge/Database-Neon%20PostgreSQL-0080FF)](https://neon.tech/)

## 1. Live Application

| Component | URL |
|---|---|
| Frontend | https://agrilink-platform-wheat.vercel.app/ |
| Backend API | https://agrilink-platform-j8jy.onrender.com/api |
| API health check | https://agrilink-platform-j8jy.onrender.com/api/health |
| Produce API | https://agrilink-platform-j8jy.onrender.com/api/produce |
| Articles API | https://agrilink-platform-j8jy.onrender.com/api/articles |

The frontend is deployed on Vercel, the NestJS backend on Render, and the production database is hosted on Neon PostgreSQL.

## 2. Project Features

- User registration and authentication using JWT and bcrypt password hashing.
- Role-based access control for FARMER, BUYER, EXTENSION_OFFICER and ADMIN.
- Farmer produce management, including creating, viewing, editing and deleting listings.
- Produce browsing by buyers.
- Buyer-to-farmer enquiries.
- Enquiry status management: PENDING, ACCEPTED, DECLINED and COMPLETED.
- Agricultural learning articles for users.
- Agricultural price insights based on user-submitted listings.
- Administrative overview and management capabilities.
- Responsive React user interface.

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite |
| Backend | NestJS 10, TypeScript |
| Database | PostgreSQL (Neon) |
| ORM | Prisma 6 |
| Authentication | JWT, bcryptjs |
| Validation | class-validator, class-transformer |
| Automated testing | Vitest |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| Database hosting | Neon |
| CI | GitHub Actions |

## 4. Repository Structure

```text
client/                 React and Vite frontend
server/                 NestJS backend API
server/prisma/          Prisma schema and seed script
server/src/             Backend modules and tests
docs/                   Project documentation
docs/screenshots/       Application screenshots
.github/workflows/      GitHub Actions workflows
```

## 5. Installation and Local Setup

### Requirements

- Node.js 20 or later
- npm 10 or later
- PostgreSQL database

### Step 1: Clone the repository

```bash
git clone https://github.com/Afandi-sys-sys/agrilink-platform.git

cd agrilink-platform

git checkout feature/production-deployment

npm install
```

### Step 2: Configure backend environment variables

Create `server/.env` and configure:

```env
DATABASE_URL="your-postgresql-pooled-connection"
DIRECT_URL="your-postgresql-direct-connection"
JWT_SECRET="your-strong-private-secret"
DEMO_PASSWORD="your-private-demo-password"
PORT=3000
```

Never commit environment files or publish database credentials, JWT secrets or demo passwords.

### Step 3: Configure the frontend

Create `client/.env.local`:

```env
VITE_API_URL="http://localhost:3000/api"
```

### Step 4: Generate Prisma Client and prepare the database

```bash
npm run db:generate
npm run db:push
```

### Step 5: Seed demonstration data

```bash
npm run db:seed
```

The seed script requires `DEMO_PASSWORD` to be configured in the backend environment.

### Step 6: Start the application

```bash
npm run dev
```

Local application addresses:

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api

Use a separate development database when testing schema changes. Do not run development database commands against production without reviewing the impact.

## 6. Demonstration Accounts

The seed script provisions the following demonstration accounts:

| Role | Email |
|---|---|
| Administrator | admin@agrilink.local |
| Farmer | farmer@agrilink.local |
| Buyer | buyer@agrilink.local |
| Extension Officer | extension@agrilink.local |

All four accounts use the private password configured through `DEMO_PASSWORD` when the accounts are initially created.

The password is deliberately not published in this repository.

These accounts are for controlled academic demonstration. Rotate or disable demonstration credentials before real-world use.

## 7. API Overview

| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/health` | Public |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/produce` | Public |
| GET | `/api/produce/:id` | Public |
| POST | `/api/produce` | Farmer/Admin |
| PATCH | `/api/produce/:id` | Listing owner/Admin |
| DELETE | `/api/produce/:id` | Listing owner/Admin |
| POST | `/api/enquiries/:produceId` | Buyer |
| GET | `/api/enquiries/mine` | Authenticated |
| PATCH | `/api/enquiries/:id/status` | Listing farmer/Admin |
| GET | `/api/articles` | Public |
| POST | `/api/articles` | Extension Officer/Admin |
| GET | `/api/insights/prices` | Public |
| GET | `/api/admin/overview` | Admin |
| GET | `/api/admin/users` | Admin |
| DELETE | `/api/admin/produce/:id` | Admin |

For further information, see [API Documentation](docs/API.md).

## 8. Testing and Quality Assurance

### Automated tests

The backend Vitest unit test suite was executed successfully.

The tests cover important application rules, including:

- Farmer and buyer registration restrictions.
- Listing ownership and administrative permissions.
- Buyer enquiry authorization.
- Supported enquiry status updates.

Run the automated checks using:

```bash
npm test
npm run build
```

### Live application acceptance testing

The following workflows were manually tested on the deployed application:

| Test | Result |
|---|---|
| Backend health endpoint | Passed |
| Production database connectivity | Passed |
| Produce API retrieval | Passed |
| Articles API retrieval | Passed |
| Farmer dashboard access | Passed |
| Creating a new produce listing | Passed |
| Buyer browsing produce | Passed |
| Buyer submitting an enquiry | Passed |
| Extension Officer dashboard access | Passed |
| Administrator dashboard access | Passed |
| Farmer updating an enquiry | Passed |
| Buyer viewing the updated enquiry status | Passed |

These are manual acceptance tests, not automated end-to-end tests.

## 9. Screenshots

Add genuine screenshots captured from the deployed application in `docs/screenshots/`.

Recommended evidence:

1. `agrilink-home.png` — Home page and produce marketplace.
2. `agrilink-farmer-dashboard.png` — Farmer dashboard and produce listings.
3. `agrilink-buyer-enquiries.png` — Buyer enquiry interface.
4. `agrilink-learning-hub.png` — Agricultural learning articles.
5. `agrilink-admin-dashboard.png` — Administrator dashboard.


Insert screenshots into this README using:

```markdown
![AgriLink home page](docs/screenshots/agrilink-home.png)
```

Capture real application screens. Do not use mockups or screenshots from another project. Remove private information and passwords before committing screenshots.

## 10. Deployment Configuration

### Vercel — Frontend

- Root directory: `client`
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable:

```env
VITE_API_URL=https://agrilink-platform-j8jy.onrender.com/api
```

### Render — Backend

- Root directory: repository root
- Build command:

```bash
npm install && npm run db:generate -w server && npm run build -w server
```

- Start command:

```bash
cd server && node dist/src/main.js
```

Configure these private environment variables in Render:

- `DATABASE_URL`
- `DIRECT_URL`
- `JWT_SECRET`

### Neon — Database

The production application uses PostgreSQL hosted on Neon.

The Prisma schema uses the PostgreSQL provider and reads its database connection settings from environment variables.

## 11. Project Documentation

- [Requirements](docs/REQUIREMENTS.md)
- [Architecture and Data Model](docs/ARCHITECTURE.md)
- [API Documentation](docs/API.md)
- [Testing and Acceptance Plan](docs/TEST-PLAN.md)
- [User Guide](docs/USER-GUIDE.md)

## 12. Limitations and Future Improvements

AgriLink is an academic minimum viable product (MVP).

Potential future improvements include:

- Integrating verified agricultural market-price information.
- Adding secure payment integration.
- Introducing notifications for buyer and farmer enquiries.
- Improving administrative reporting and analytics.
- Implementing stronger audit logging and monitoring.
- Adding automated end-to-end tests.
- Improving production backup and database migration procedures.

Asking prices are user-entered listing prices and should not be interpreted as official or independently verified market prices. The application does not process payments or guarantee transaction fulfilment.

## 13. Project Status

The AgriLink application has been deployed successfully, and its main user workflows have been manually tested on the live environment.

The production frontend, backend and PostgreSQL database are operational.

**Repository:** https://github.com/Afandi-sys-sys/agrilink-platform

**Active deployment branch:** `feature/production-deployment`
