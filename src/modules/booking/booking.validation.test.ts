import test from "node:test";
import assert from "node:assert/strict";
import {
  bookingIdParamsValidationSchema,
  createBookingValidationSchema,
} from "./booking.validation";

test("booking validation requires positive integer values", () => {
  assert.equal(
    createBookingValidationSchema.safeParse({ event_id: 1, tickets_booked: 2 }).success,
    true
  );
  assert.equal(
    createBookingValidationSchema.safeParse({ event_id: 1, tickets_booked: 0 }).success,
    false
  );
});

test("booking params reject non-numeric IDs", () => {
  assert.equal(bookingIdParamsValidationSchema.parse({ id: "7" }).id, 7);
  assert.equal(bookingIdParamsValidationSchema.safeParse({ id: "cancel" }).success, false);
  assert.equal(bookingIdParamsValidationSchema.safeParse({ id: "0" }).success, false);
});
