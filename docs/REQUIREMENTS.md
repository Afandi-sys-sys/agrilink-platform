# Software Requirements Specification

## Purpose
AgriLink is a web platform prototype that improves discovery between smallholder farmers and produce buyers and provides practical agricultural information.

## Problem
Small-scale producers may struggle to reach buyers and communicate available produce, quantities and asking prices. Buyers may have difficulty discovering local supply. AgriLink provides a shared place for listings, enquiries and learning resources.

## Stakeholders
- Farmer: manages a basic profile and publishes produce.
- Buyer: searches listings and sends purchase enquiries.
- Extension officer: publishes agricultural resources.
- Administrator: views platform totals and users and moderates listings.

## Functional requirements
| ID | Requirement | Priority |
|---|---|---|
| FR-01 | Register as farmer or buyer. | Must |
| FR-02 | Sign in and receive JWT. | Must |
| FR-03 | Hash passwords before persistence. | Must |
| FR-04 | Farmer manages own produce listings. | Must |
| FR-05 | Public browsing and filtering by keyword, crop and county. | Must |
| FR-06 | Buyer sends an enquiry for a listing. | Must |
| FR-07 | Farmer reviews and updates enquiry status. | Must |
| FR-08 | Extension officer publishes learning resources. | Should |
| FR-09 | Public reads resources. | Should |
| FR-10 | Admin views summary/users and moderates listings. | Should |
| FR-11 | Visitors view indicative asking-price summaries calculated from active listings. | Should |

## Non-functional requirements
- Security: backend authorization, password hashing, input validation and no public privileged-role registration.
- Usability: responsive layout, clear navigation and readable forms.
- Maintainability: TypeScript, Prisma schema and documented routes.
- Portability: SQLite local setup; PostgreSQL recommended for production.
- Integrity: sample listings are illustrative; asking prices are not official market data.

## Scope exclusions
Payments, delivery logistics, live weather, official market-price feeds, SMS and precise farm mapping are future enhancements.

## Acceptance criteria
A fresh install must generate Prisma client, create and seed database, build both applications, start both servers, authenticate demo roles, browse/create listings, send buyer enquiry and read/publish resources with correct role.