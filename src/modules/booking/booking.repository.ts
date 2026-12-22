
import { pool } from "../../db";
import { AppError } from "../../utils/AppError";
import type {
  IBooking,
  IUserBookingItem,
} from "./booking.interface";

// Format booking database response
const formatBooking = (row: any): IBooking => {
  return {
    id: Number(row.id),
    event_id: Number(row.event_id),
    attendee_id: Number(row.attendee_id),
    tickets_booked: Number(row.tickets_booked),
    total_price: Number(row.total_price).toFixed(2),
    status: row.status,
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : row.created_at,
    updated_at:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : row.updated_at,
  };
};

// Get single booking by ID
const getBookingById = async (
  id: number
): Promise<IBooking | null> => {
  const result = await pool.query(
    "SELECT * FROM bookings WHERE id = $1",
    [id]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return formatBooking(result.rows[0]);
};

// Get all bookings by attendee ID
const getBookingsByAttendeeId = async (
  attendeeId: number
): Promise<IUserBookingItem[]> => {
  const result = await pool.query(
    `SELECT
      b.id,
      b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at,
      e.id AS event_id,
      e.title AS event_title,
      e.date AS event_date,
      e.location AS event_location
     FROM bookings b
     JOIN events e ON b.event_id = e.id
     WHERE b.attendee_id = $1
     ORDER BY b.created_at DESC`,
    [attendeeId]
  );

  return result.rows.map((row) => ({
    id: Number(row.id),
    event: {
      id: Number(row.event_id),
      title: row.event_title,
      date:
        row.event_date instanceof Date
          ? row.event_date.toISOString()
          : row.event_date,
      location: row.event_location,
    },
    tickets_booked: Number(row.tickets_booked),
    total_price: Number(row.total_price).toFixed(2),
    status: row.status,
    created_at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : row.created_at,
  }));
};

// Create booking with transaction and overbooking protection
const createBookingTransaction = async (
  eventId: number,
  attendeeId: number,
  ticketsBooked: number,
  totalPrice: string
): Promise<IBooking> => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const eventResult = await client.query(
      "SELECT * FROM events WHERE id = $1 FOR UPDATE",
      [eventId]
    );
    if (eventResult.rowCount === 0) {
      throw new AppError(404, "Event not found");
    }

    const event = eventResult.rows[0];
    if (Number(event.available_seats) < ticketsBooked) {
      throw new AppError(400, "Insufficient available seats for this event");
    }

    const seatResult = await client.query(
      `UPDATE events
       SET available_seats = available_seats - $1,
           updated_at = NOW()
       WHERE id = $2
       AND available_seats >= $1
       RETURNING id`,
      [ticketsBooked, eventId]
    );

    if (seatResult.rowCount === 0) {
      throw new AppError(
        400,
        "Insufficient available seats for this event"
      );
    }

    // Create booking
    const bookingResult = await client.query(
      `INSERT INTO bookings
       (
         event_id,
         attendee_id,
         tickets_booked,
         total_price,
         status,
         created_at,
         updated_at
       )
       VALUES ($1, $2, $3, $4, 'confirmed', NOW(), NOW())
       RETURNING *`,
      [eventId, attendeeId, ticketsBooked, totalPrice]
    );

    await client.query("COMMIT");

    return formatBooking(bookingResult.rows[0]);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Cancel booking with transaction and prevent double seat restoration
const cancelBookingTransaction = async (
  bookingId: number,
  eventId: number,
  ticketsBooked: number
): Promise<IBooking> => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      "SELECT id FROM bookings WHERE id = $1 FOR UPDATE",
      [bookingId]
    );

    const bookingResult = await client.query(
      `UPDATE bookings
       SET status = 'cancelled',
           updated_at = NOW()
       WHERE id = $1
       AND event_id = $2
       AND tickets_booked = $3
       AND status = 'confirmed'
       RETURNING *`,
      [bookingId, eventId, ticketsBooked]
    );

    if (bookingResult.rowCount === 0) {
      throw new AppError(
        409,
        "Booking is already cancelled or cannot be cancelled"
      );
    }

    // Restore seats only after successful cancellation
    const seatResult = await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1,
           updated_at = NOW()
       WHERE id = $2
       RETURNING id`,
      [ticketsBooked, eventId]
    );

    if (seatResult.rowCount === 0) {
      throw new AppError(404, "Associated event not found");
    }

    await client.query("COMMIT");

    return formatBooking(bookingResult.rows[0]);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Export repository functions
export const bookingRepository = {
  getBookingById,
  getBookingsByAttendeeId,
  createBookingTransaction,
  cancelBookingTransaction,
};
