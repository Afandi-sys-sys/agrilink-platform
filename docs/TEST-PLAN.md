# Test and Acceptance Plan

## Automated checks

The current automated backend Vitest suite contains four unit tests covering:
- public self-registration role restrictions;
- listing ownership and administrator override;
- buyer enquiry eligibility;
- permitted enquiry status transitions.

Run locally:

```bash
npm install
cp .env.example server/.env
# Edit server/.env with a development PostgreSQL DATABASE_URL, DIRECT_URL and JWT_SECRET.
npm run db:generate
npm run db:push
npm run db:seed
npm test
npm run build
```

GitHub Actions runs dependency installation, Prisma Client generation, backend unit tests and frontend/backend production builds. It does not run database migrations, seed a database, or run automated HTTP end-to-end tests.

## Manual end-to-end acceptance matrix

Run these against the deployed frontend/API or a local environment with a test database. Use unique email addresses for new accounts.

| ID | Scenario | Expected result | Result / evidence |
|---|---|---|---|
| T-01 | GET /api/health | HTTP 200, status ok | Pending manual run |
| T-02 | Register farmer | HTTP 201; token returned; password omitted | Pending manual run |
| T-03 | Register same email again | HTTP 400 | Pending manual run |
| T-04 | Attempt ADMIN or EXTENSION_OFFICER self-registration | HTTP 400; privileged account is not created | Pending manual run |
| T-05 | Login with wrong password | HTTP 401 | Pending manual run |
| T-06 | Browse produce | HTTP 200; available listings shown | Pending manual run |
| T-07 | Farmer creates listing | HTTP 201; authenticated farmer owns listing | Pending manual run |
| T-08 | Buyer attempts to create listing | HTTP 403 | Pending manual run |
| T-09 | Buyer sends enquiry | HTTP 201; buyer and listing linked | Pending manual run |
| T-10 | Listing owner updates enquiry | HTTP 200 | Pending manual run |
| T-11 | Unrelated user edits listing | HTTP 403 | Pending manual run |
| T-12 | Public user posts article | HTTP 401 | Pending manual run |
| T-13 | Extension officer posts article | HTTP 201 | Pending manual run |
| T-14 | Farmer accesses admin overview | HTTP 403 | Pending manual run |
| T-15 | Admin accesses overview | HTTP 200 | Pending manual run |
| T-16 | Search by crop/county | Matching listings returned | Pending manual run |
| T-17 | Mobile viewport | Navigation and cards remain usable | Pending manual run |
| T-18 | GET /api/insights/prices | Average asking-price summaries grouped by crop, county and unit; empty result is valid | Pending manual run |
| T-19 | Refresh after creating a listing | Listing remains available from the database | Pending manual run |
| T-20 | Buyer and farmer use separate accounts | Each sees only their permitted actions/data | Pending manual run |

## Evidence to capture

Before submission, record the date and actual result for each test performed. Capture:
- landing page and marketplace;
- registration/login;
- farmer listing creation;
- buyer enquiry and farmer enquiry inbox;
- knowledge hub and admin page;
- successful GitHub Actions run;
- successful production build output.

Do not mark pending tests as passed. The manual matrix is an acceptance checklist, not an automated end-to-end test suite.
