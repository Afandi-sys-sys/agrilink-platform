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

## 9. Screenshots evidences

![AgriLink home page]<img width="1366" height="606" alt="image" src="https://github.com/user-attachments/assets/59d21ed6-0775-4008-8536-50cb5876b5fe" />

![Agrilink farmer dashboard]<img width="1366" height="612" alt="image" src="https://github.com/user-attachments/assets/376e3a6a-eaac-46d5-a8d5-27bcf6ac38bd" />
<img width="693" height="597" alt="image" src="https://github.com/user-attachments/assets/b324e629-4c6b-4b9e-8ec8-9346abb61392" />

![Agrilink buyer enquiries]<img width="1356" height="610" alt="image" src="https://github.com/user-attachments/assets/bd02d9a5-e336-4fee-8ed6-2ae7f309757f" />

![Agrilink learning hub]<img width="1363" height="608" alt="image" src="https://github.com/user-attachments/assets/f8181d88-6d3f-4f68-97b3-9dc0204faeec" />
<img width="1366" height="608" alt="image" src="https://github.com/user-attachments/assets/55101adf-c86f-470d-bcc6-b48a9179fd52" />

![Agrilink administrator dashboard]<img width="1366" height="608" alt="agrilink-admin-dashboard" src="https://github.com/user-attachments/assets/c4bd085d-88ef-4d47-b9a2-65381c4a217f" />

<img width="1362" height="609" alt="agrilink-extension-dashboard" src="https://github.com/user-attachments/assets/74b1ddcd-ab2c-4eed-ab92-db012cd8d0a9" />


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
