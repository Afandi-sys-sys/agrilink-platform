# AgriLink

**Smart Agriculture & Market Access Platform**

AgriLink is a full-stack web application designed to connect smallholder farmers with produce buyers and agricultural support services. It aims to improve market access, make produce information easier to discover, and provide location-aware agricultural insights.

## Project status

🚧 **In development** — this repository is being built as an individual software engineering capstone project.

## Planned user roles

- **Farmer:** manage a farm profile and publish produce listings.
- **Buyer:** discover produce, contact farmers, and submit purchase enquiries or orders.
- **Extension officer:** publish agricultural information and guidance.
- **Administrator:** manage users, moderate listings, and oversee platform activity.

## Planned core features

1. User registration, login, and role-based authorization.
2. Farmer profiles and farm location records.
3. Produce marketplace with search and filters.
4. Purchase enquiries and order-status tracking.
5. Market-price records with source, location, and date.
6. Interactive map for farm and market locations.
7. Agricultural knowledge centre.
8. Administrative dashboard and moderation tools.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Mapping | Leaflet, OpenStreetMap |
| Authentication | JWT, bcrypt |
| Testing | Jest, Playwright |
| CI | GitHub Actions |

## Planned repository structure

```text
agrilink-platform/
├── frontend/
├── backend/
├── docs/
├── .github/
│   └── workflows/
├── .gitignore
└── README.md
```

## Getting started

Installation and local development instructions will be added as the applications are implemented.

## Project documentation

The `docs/` directory will contain the requirements specification, architecture, database design, API documentation, test plan, and user guide.

## Development principles

- Keep secrets and environment files out of version control.
- Validate inputs and enforce authorization on the backend.
- Write tests for critical business rules.
- Use small, meaningful commits and feature branches.
- Document setup steps and design decisions.
- Do not expose precise private farm locations without consent.

## Data integrity

Market prices and agricultural guidance must be labelled with their sources and dates. Manually entered or sample data must not be presented as verified live data.

## Disclaimer

AgriLink is an academic software project. Features and integrations will be described as implemented only after they have been built and tested.
