# Event & Ticket Booking Platform - Backend

A backend server built with **Node.js**, **Express.js**, **TypeScript**, and **PostgreSQL** for managing events, ticket bookings, authentication, and real-time seat availability.

## Live URL & Technical Interview Videos

- **Live Deployed URL:** [https://eventhive-api-snowy.vercel.app](https://eventhive-api-snowy.vercel.app)
- **Base API URL:** [https://eventhive-api-snowy.vercel.app/api/v1](https://eventhive-api-snowy.vercel.app/api/v1)

### Technical Interview Videos

1. **JWT Authentication Flow:** [Watch Video](https://drive.google.com/file/d/1T3sh6rOSjlmqTm5Q-w5s-5rCzle_N853/view?usp=drive_link)
2. **Role-Based Authorization:** [Watch Video](https://drive.google.com/file/d/1FLEBsihGEakpysk9_MYrVtFh-6RIrxzB/view?usp=drive_link)

## Tech Stack

- **Runtime & Language:** Node.js, TypeScript
- **Framework:** Express.js
- **Database:** NeonDB (PostgreSQL)
- **Validation & Security:** Zod, JWT (`jsonwebtoken`), Bcrypt
- **Build Tools:** `tsup`, `tsx`

---

## Implementation Flow

The application follows a modular, layered architecture:

**Router → Validation → Authentication & Authorization → Controller → Service → Repository → PostgreSQL Database**

---

## API Endpoints

### 1. Authentication (`/api/v1/auth`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/auth/signup` | Public | Register a new attendee or organizer |
| `POST` | `/api/v1/auth/login` | Public | Login and receive JWT token |

### 2. Events (`/api/v1/events`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/events` | Organizer | Create a new event |
| `GET` | `/api/v1/events` | Public | Get all events (supports `?search=keyword`) |
| `GET` | `/api/v1/events/:id` | Public | Get single event details |
| `PATCH` | `/api/v1/events/:id` | Organizer (Owner) | Update event details |
| `DELETE` | `/api/v1/events/:id` | Organizer (Owner) | Delete an event (subject to booking restrictions) |

### 3. Bookings (`/api/v1/bookings`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/v1/bookings` | Authenticated | Book ticket(s) for an event |
| `GET` | `/api/v1/bookings` | Authenticated | Get all bookings of the logged-in user |
| `GET` | `/api/v1/bookings/:id` | Authenticated (Owner) | Get a single booking |
| `PATCH` | `/api/v1/bookings/:id/cancel` | Authenticated (Owner) | Cancel booking and release seats |

---

## Local Setup Guide

### 1. Clone the Repository & Install Dependencies

```bash
git clone https://github.com/shrabon10/Event-Booking-BackEnd.git
cd Event-Booking-BackEnd
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
PORT=5001
DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<database>?sslmode=require
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

Database tables are initialized through `initDB()` when the server starts, or you can execute `schema.sql` manually.

### 3. Run the Project

**Development mode:**

```bash
npm run dev
```

**Production build:**

```bash
npm run build
npm start
```

The server runs at:

`http://localhost:5001`

---

## Database

The project uses NeonDB (PostgreSQL) with three main tables:

- **users:** Stores user information, credentials, and roles.
- **events:** Stores event details, organizer information, and seat availability.
- **bookings:** Stores ticket reservations, attendee information, and booking status.

---

## Testing

Use Postman to test the API endpoints.

1. Register an attendee or organizer.
2. Login and copy the JWT token.
3. Add the token under **Authorization → Bearer Token**.
4. Create an event using an organizer account.
5. Book tickets using an attendee account.
6. View and cancel bookings.
7. Test role-based access and booking ownership.

---

## Deployment

The backend is deployed on **Vercel** and uses **NeonDB** for PostgreSQL database hosting.

- **Live URL:** https://eventhive-api-snowy.vercel.app
- **API Base URL:** https://eventhive-api-snowy.vercel.app/api/v1

Configure the required environment variables in Vercel before deployment.