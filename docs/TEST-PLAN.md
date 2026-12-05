# Test and Acceptance Plan

## Automated checks
The backend Vitest suite covers four pure business rules: public registration roles, listing ownership, enquiry eligibility and allowed enquiry status transitions. The GitHub Actions workflow also runs Prisma generate/push/seed and both application builds.

Run `npm install`, `cp .env.example server/.env`, `npm run db:generate`, `npm run db:push`, `npm run db:seed`, `npm run test -w server`, then `npm run build`. Record actual output/date. Do not claim a check passed unless executed.

## Manual acceptance matrix
| ID | Scenario | Expected result |
|---|---|---|
| T-01 | GET /api/health | HTTP 200, status ok |
| T-02 | Register farmer | HTTP 201; token returned; password omitted |
| T-03 | Duplicate email | HTTP 400 |
| T-04 | Attempt ADMIN/EXTENSION_OFFICER self-registration | HTTP 400; privileged account is not created |
| T-05 | Wrong password | HTTP 401 |
| T-06 | Browse produce | HTTP 200; available listings only |
| T-07 | Farmer creates listing | HTTP 201; authenticated farmer owns listing |
| T-08 | Buyer creates listing | HTTP 403 |
| T-09 | Buyer sends enquiry | HTTP 201; buyer and listing linked |
| T-10 | Listing owner updates enquiry | HTTP 200 |
| T-11 | Unrelated user edits listing | HTTP 403 |
| T-12 | Public user posts article | HTTP 401 |
| T-13 | Extension officer posts article | HTTP 201 |
| T-14 | Farmer accesses admin overview | HTTP 403 |
| T-15 | Admin accesses overview | HTTP 200 |
| T-16 | Search by crop/county | Matching listings returned |
| T-17 | Mobile viewport | Navigation/cards usable |
| T-18 | GET /api/insights/prices | Returns average asking-price summaries grouped by crop, county and unit; empty result is valid when no listings exist |

## Evidence
Capture landing page, marketplace, registration/login, farmer listing, buyer enquiry, knowledge hub and successful build output.