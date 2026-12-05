# AgriLink Capstone Project Report

> **Submission note:** Complete the cover-page fields and the local demonstration/evaluation section before submitting. Do not claim manual scenarios passed until you have executed them and captured evidence.

## Cover page

- **Project title:** AgriLink — Smart Agriculture & Market Access Platform
- **Student name:** [Insert student name]
- **Registration number:** [Insert registration number]
- **Programme/course:** [Insert programme]
- **Institution:** [Insert institution]
- **Supervisor/lecturer:** [Insert name]
- **Submission date:** 5 December 2026

## Abstract

AgriLink is a web-based marketplace prototype designed to improve connections between smallholder farmers and produce buyers. Farmers can publish produce listings containing crop, quantity, unit, county and asking price. Buyers can discover available listings and submit enquiries. The platform also provides an agricultural knowledge hub for extension resources, aggregated asking-price insights from current listings, and an administrative view for basic platform oversight.

The application uses a React and TypeScript frontend, a NestJS REST API, Prisma ORM and SQLite for local demonstration. Authentication uses JSON Web Tokens, passwords are hashed with bcrypt, and protected operations enforce role and listing-ownership checks. The repository includes requirements, architecture and data-model documentation, API guidance, a user guide, automated business-rule tests and a GitHub Actions build workflow.

The current release is an academic minimum viable product. It does not process payments, provide an official live market-price feed, or guarantee transactions. Seeded marketplace data is illustrative and must not be interpreted as verified market information.

## 1. Introduction

Agriculture is an important part of Kenya's economy and livelihoods. Smallholder farmers need ways to communicate available produce and reach potential buyers, while buyers need a convenient way to discover local supply. Agricultural learning resources can also help users access practical information.

AgriLink addresses these needs through a shared web application for produce discovery, purchase enquiries and agricultural learning content.

### 1.1 Problem statement

Farmers and buyers may rely on fragmented communication channels to identify produce availability, quantities, locations and asking prices. This can make discovery and initial communication difficult. AgriLink provides a central prototype marketplace where farmers can publish listings and buyers can send structured enquiries.

### 1.2 Aim

To design and implement a web-based platform that connects smallholder farmers with produce buyers and provides access to agricultural learning resources.

### 1.3 Objectives

1. Implement secure registration and login for platform users.
2. Provide role-based access for farmers, buyers, extension officers and administrators.
3. Allow farmers to create and manage produce listings.
4. Allow buyers to search/filter listings and submit enquiries.
5. Track the status of purchase enquiries.
6. Provide a knowledge hub for agricultural resources.
7. Provide administrators with basic platform statistics and listing moderation.
8. Document and verify key business rules and application builds.

### 1.4 Scope

The MVP includes authentication, produce listings, search/filtering, enquiries, a knowledge hub, aggregated asking-price insights, a basic admin dashboard and local database setup. Payments, delivery coordination, live weather, official market-price feeds, SMS and farm-coordinate mapping are outside the current release.

## 2. Requirements

### 2.1 User roles

- **Farmer:** manages a basic account and publishes produce listings.
- **Buyer:** searches listings and submits enquiries.
- **Extension officer:** publishes agricultural resources.
- **Administrator:** reviews platform totals and users and removes inappropriate listings.

### 2.2 Functional requirements

- Users can register and sign in.
- Passwords are hashed before storage.
- Farmers can create, edit and delete their own listings.
- Public visitors can search listings by keyword, crop and county.
- Buyers can submit enquiries for available produce.
- Farmers can view received enquiries and accept or decline pending requests.
- Extension officers can publish agricultural resources.
- Administrators can inspect platform totals and users and moderate listings.

### 2.3 Non-functional requirements

- Backend authorization is applied to protected operations.
- API input is validated.
- The interface adapts to smaller screens.
- TypeScript and Prisma support maintainability.
- Local setup should not require a separately installed database server.

## 3. System design

### 3.1 Architecture

The solution uses a client-server architecture. The React frontend communicates with the NestJS API over HTTP using JSON. Protected requests include a bearer token. The API validates input, authenticates the user, checks permissions and uses Prisma to access the SQLite database.

```mermaid
flowchart LR
  UI[React and TypeScript] -->|HTTP and JWT| API[NestJS REST API]
  API --> AUTH[Authentication and role guards]
  API --> ORM[Prisma ORM]
  ORM --> DB[(SQLite)]
```

### 3.2 Data model

The database contains four main entities:

- **User:** name, unique email, password hash, role, phone and county.
- **Produce:** title, crop, description, quantity, unit, asking price, county, availability and farmer relationship.
- **Enquiry:** buyer relationship, produce relationship, requested quantity, message and status.
- **Article:** title, category, summary, content, author and creation date.

A farmer can publish multiple produce listings. A buyer can send multiple enquiries. Each enquiry relates to one buyer and one produce listing.

### 3.3 Security decisions

- Passwords are hashed with bcrypt.
- Authentication uses signed JWTs.
- Public registration permits farmer and buyer roles only.
- Extension officer and administrator accounts are provisioned separately.
- Listing updates and deletion check the listing owner or administrator role.
- Buyer identity is derived from the authenticated token when an enquiry is created.
- The frontend is not trusted to enforce authorization; the API performs the checks.

## 4. Implementation

### 4.1 Frontend

The React application provides a landing page, marketplace, search and county/crop filters, registration and login forms, produce-listing forms, buyer enquiry forms, enquiry inbox, knowledge hub and administrator dashboard.

### 4.2 Backend

The NestJS API provides health, authentication, produce, enquiry, article and administration endpoints. A global validation pipe rejects invalid request bodies. CORS is enabled for local frontend development.

### 4.3 Database

Prisma defines the data model. SQLite is used for convenient local evaluation. The seed script creates demonstration accounts, example listings and agricultural resources. The seeded produce listings are explicitly illustrative.

### 4.4 Demo accounts

All seeded demo accounts use the same local-only password: `AgriLinkDemo123!`.

| Role | Demo email |
|---|---|
| Administrator | admin@agrilink.local |
| Farmer | farmer@agrilink.local |
| Buyer | buyer@agrilink.local |
| Extension officer | extension@agrilink.local |

These credentials must not be used in a public deployment.

## 5. Testing and verification

### 5.1 Automated verification

The GitHub Actions workflow runs dependency installation, Prisma client generation, database push, database seeding, backend unit tests and both application builds.

The backend Vitest suite contains four business-rule tests covering:
1. Public registration role restrictions.
2. Listing ownership and administrator permissions.
3. Buyer enquiry eligibility.
4. Allowed enquiry status updates.

The pull-request workflow completed successfully for Prisma generation, database push, seeding, all four unit tests and backend/frontend builds.

### 5.2 Local acceptance testing

**Complete this section after running the application on the submission computer.**

| Test | Action | Result | Evidence |
|---|---|---|---|
| Login | Sign in with seeded farmer account | [Pass/Fail] | [Screenshot] |
| Marketplace | Browse and search produce | [Pass/Fail] | [Screenshot] |
| Listing | Create a produce listing as farmer | [Pass/Fail] | [Screenshot] |
| Enquiry | Submit an enquiry as buyer | [Pass/Fail] | [Screenshot] |
| Enquiry status | Accept/decline as listing farmer | [Pass/Fail] | [Screenshot] |
| Knowledge hub | Publish/read a resource | [Pass/Fail] | [Screenshot] |
| Admin | View statistics and remove a listing | [Pass/Fail] | [Screenshot] |
| Responsive UI | Check a mobile viewport | [Pass/Fail] | [Screenshot] |

### 5.3 How to run checks

From the repository root:

```bash
cp .env.example server/.env
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm test
npm run build
```

## 6. Limitations

- The database is SQLite for local evaluation; production deployment should use managed PostgreSQL.
- Demo listings are sample records, not verified live offers.
- The platform does not contain an official market-price data feed.
- No payment processing or escrow is implemented.
- No delivery/logistics workflow is implemented.
- No live weather service, SMS notification or interactive farm map is included.
- The MVP does not provide production-grade rate limiting, audit logging or a full account-recovery flow.

## 7. Future enhancements

1. Integrate a trusted and dated market-price data source.
2. Add a map using consent-based approximate farm locations.
3. Add order fulfilment and delivery tracking.
4. Integrate a payment provider using a sandbox before production use.
5. Add notifications and account recovery.
6. Migrate to PostgreSQL and deploy with HTTPS, backups and managed secrets.
7. Expand automated integration and browser end-to-end testing.

## 8. Conclusion

AgriLink demonstrates a full-stack approach to connecting farmers and buyers through produce listings and purchase enquiries, supported by an agricultural knowledge hub and role-based administration. The MVP establishes the core data model, API, user interface, security boundaries and development workflow. The documented limitations identify the work required before production use.

## References

- NestJS documentation: https://docs.nestjs.com/
- React documentation: https://react.dev/
- Prisma documentation: https://www.prisma.io/docs
- Vite documentation: https://vite.dev/guide/
- SQLite documentation: https://www.sqlite.org/docs.html
