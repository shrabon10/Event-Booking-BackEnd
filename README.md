# EventHive - Event & Ticket Booking API

A modular Node.js, Express 5, TypeScript, and PostgreSQL backend for event management and ticket reservations.

## Live API

- API: https://event-eight-phi.vercel.app
- Base URL: https://event-eight-phi.vercel.app/api/v1

## Technical Interview Video

- JWT authentication flow and role-based authorization: https://drive.google.com/file/d/1Oo-9RVcDs0DsAB_jFgM9HJcxQM2imHpa/view

## Technology

- Node.js 22/24
- Express 5
- TypeScript strict mode
- PostgreSQL with the native `pg` Pool
- Zod validation
- bcrypt password hashing
- JSON Web Tokens

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Required environment variables:

```env
PORT=5001
DATABASE_URL=postgresql://user:password@host:5432/eventhive?sslmode=require
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
```

The server initializes its PostgreSQL tables automatically. You may also run `schema.sql` manually.

## Commands

```bash
npm run dev
npm test
npm run typecheck
npm run check
npm run build
npm start
```

The production server listens locally on `PORT` or the configured default, port `5001`.

## Authentication

Protected endpoints accept either of these header formats:

```text
Authorization: Bearer <JWT_TOKEN>
Authorization: <JWT_TOKEN>
```

JWT payload:

```json
{"id":1,"role":"organizer"}
```

## API Endpoints

### Authentication

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Public | Register an attendee or organizer |
| POST | `/api/v1/auth/login` | Public | Log in and receive a JWT |

Signup body:

```json
{"name":"Sarah Connor","email":"sarah@eventhive.com","password":"securePassword123","role":"organizer"}
```

Login body:

```json
{"email":"sarah@eventhive.com","password":"securePassword123"}
```

### Events

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/events` | Organizer | Create an event |
| GET | `/api/v1/events` | Public | List events; optional `?search=TypeScript` |
| GET | `/api/v1/events/:id` | Public | Get event and organizer details |
| PATCH | `/api/v1/events/:id` | Organizer owner | Update event fields |
| DELETE | `/api/v1/events/:id` | Organizer owner | Delete an event without confirmed bookings |

Create-event body:

```json
{
  "title":"TypeScript Advanced Architecture",
  "description":"Deep dive into enterprise TS patterns.",
  "category":"tech",
  "date":"2026-12-10T10:00:00.000Z",
  "location":"Dhaka Tech Hub",
  "total_seats":50,
  "price":1500
}
```

### Bookings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/v1/bookings` | Authenticated | Reserve tickets |
| GET | `/api/v1/bookings` | Authenticated | Get the caller's booking history |
| PATCH | `/api/v1/bookings/:id/cancel` | Booking owner | Cancel a confirmed booking |

Booking body:

```json
{"event_id":1,"tickets_booked":2}
```

## Response Format

Success:

```json
{"success":true,"message":"Operation description","data":{}}
```

Validation errors:

```json
{
  "success":false,
  "message":"Validation Error",
  "errors":[{"field":"tickets_booked","message":"Must be at least 1"}]
}
```

Business failures return the appropriate `400`, `401`, `403`, `404`, `409`, or `500` status with a clear message.

## Database Rules

- IDs use PostgreSQL `SERIAL` primary keys.
- Email addresses are unique.
- `total_seats` and `available_seats` enforce seat constraints.
- `tickets_booked` must be positive.
- Confirmed bookings prevent event deletion.
- Booking transactions lock event rows and prevent overselling.
- Cancellation restores seats and cannot run twice.
- Raw SQL uses parameterized `pg` queries.

## Deployment

Deploy this Express application to Vercel or another Node-compatible host. Configure `DATABASE_URL`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `PORT` as environment variables and use NeonDB, Supabase, or Aiven for PostgreSQL.
