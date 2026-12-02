# Event & Ticket Booking Platform - Backend

A backend server built with **Node.js**, **Express.js**, **TypeScript**, and **PostgreSQL** for managing events, ticket bookings, authentication, and real-time seat availability.

---

## Live URL & Technical Interview Videos

- **Live Deployed URL:** [https://event-eight-phi.vercel.app](https://event-booking-brown-iota.vercel.app)
- **Base API:** `https://event-eight-phi.vercel.app/api/v1`

### Technical Interview Videos

### Technical Interview Video

**JWT Authentication Flow & Role-Based Authorization:** [Watch Video](https://drive.google.com/file/d/1Oo-9RVcDs0DsAB_jFgM9HJcxQM2imHpa/view)
---

## Tech Stack

- **Runtime & Language:** Node.js, TypeScript
- **Framework:** Express.js
- **Database:** NeonDB (PostgreSQL)
- **Validation & Security:** Zod, JWT (`jsonwebtoken`), Bcrypt
- **Build Tools:** `tsup`, `tsx`

---

## Implementation Flow

The application follows a modular, layered architecture:

```text
Request → Router → Zod Validation → Auth & RBAC Middleware
        → Controller → Service → Repository → PostgreSQL
```

- **Authentication:** Passwords are hashed using `bcrypt` (10 rounds). On login, a JWT containing the user ID and role is issued.
- **Role-Based Access Control (RBAC):** Middleware verifies JWT tokens and restricts access based on user roles (`attendee` and `organizer`).
- **Event Management:** Organizers can create, update, and delete their own events.
- **Booking Management:** Authenticated users can book tickets, view their bookings, and cancel their own bookings.
- **ACID Transactions:** Booking and cancellation operations use database transactions to maintain seat availability and prevent overbooking.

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
git clone <repository_url>
cd Event-Booking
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

- **Live URL:** https://event-eight-phi.vercel.app
- **API Base URL:** https://event-eight-phi.vercel.app/api/v1

Configure the required environment variables in Vercel before deployment.
