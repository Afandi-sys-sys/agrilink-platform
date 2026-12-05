# Architecture and Data Model

## Architecture
```mermaid
flowchart LR
 Browser[React TypeScript UI] -->|HTTP JSON and JWT| API[NestJS REST API]
 API --> Guard[Authentication and role guards]
 API --> ORM[Prisma ORM]
 ORM --> DB[(SQLite local database)]
```
The browser never connects directly to the database. All authorization and validation are enforced by the API. The demo client stores JWT in localStorage; production should assess secure same-site cookies and a stronger threat model.

## Data relationships
```mermaid
erDiagram
 USER ||--o{ PRODUCE : publishes
 USER ||--o{ ENQUIRY : sends
 PRODUCE ||--o{ ENQUIRY : receives
 USER { string id PK string email UK string role string passwordHash }
 PRODUCE { string id PK string farmerId FK string crop float quantity float pricePerUnit }
 ENQUIRY { string id PK string buyerId FK string produceId FK string status }
 ARTICLE { string id PK string title string category string content }
```

## Design decisions
1. A listing belongs to one farmer; deleting a farmer cascades to listings and enquiries.
2. Enquiry buyer identity comes from the JWT, not a client-supplied buyer ID.
3. Public registration cannot assign ADMIN or EXTENSION_OFFICER.
4. Listing prices are user-entered asking prices, not official market prices.
5. SQLite simplifies local evaluation; production should use PostgreSQL with migrations and backups.