# API Reference

Base URL: http://localhost:3000/api. Protected routes require `Authorization: Bearer <token>`.

## Authentication
- `POST /auth/register` — `{ name, email, password, phone?, county?, role? }`; role may be FARMER or BUYER.
- `POST /auth/login` — `{ email, password }`.
- Response: `{ accessToken, user }`; password hash is omitted.

## Produce
- `GET /produce?search=&county=&crop=` — public available listings.
- `GET /produce/:id` — public details.
- `POST /produce` — FARMER/ADMIN; `{ title, crop, description, quantity, unit?, pricePerUnit, county, imageUrl? }`.
- `PATCH /produce/:id`, `DELETE /produce/:id` — listing owner or ADMIN.

## Enquiries
- `POST /enquiries/:produceId` — BUYER; `{ quantity, message }`.
- `GET /enquiries/mine` — buyer sees sent enquiries; farmer sees enquiries for own listings.
- `PATCH /enquiries/:id/status` — listing owner/ADMIN; status ACCEPTED, DECLINED or COMPLETED.

## Knowledge resources
- `GET /articles` — public.
- `POST /articles` — EXTENSION_OFFICER/ADMIN; `{ title, category, summary, content }`.

## Market insights
- `GET /insights/prices` — public aggregation of active AgriLink listing asking prices, grouped by crop, county and unit. These are user-entered asking prices, not official market rates.

## Administration
- `GET /admin/overview`, `GET /admin/users`, `DELETE /admin/produce/:id` — ADMIN only.

## Common errors
- 400 invalid input/state; 401 missing/invalid token or credentials; 403 insufficient role/ownership; 404 resource not found.