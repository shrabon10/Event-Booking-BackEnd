import test from "node:test";
import assert from "node:assert/strict";
import {
  createEventValidationSchema,
  eventIdParamsValidationSchema,
  updateEventValidationSchema,
} from "./event.validation";

const validEvent = {
  title: "TypeScript Advanced Architecture",
  description: "Deep dive into TypeScript",
  category: "tech",
  date: "2026-12-10T10:00:00.000Z",
  location: "Dhaka Tech Hub",
  total_seats: 50,
  price: 1500,
};

test("create event validation accepts valid inventory", () => {
  assert.equal(createEventValidationSchema.safeParse(validEvent).success, true);
});

test("create event validation rejects invalid inventory", () => {
  assert.equal(
    createEventValidationSchema.safeParse({ ...validEvent, total_seats: 0 }).success,
    false
  );
});

test("event update requires at least one field", () => {
  assert.equal(updateEventValidationSchema.safeParse({}).success, false);
  assert.equal(updateEventValidationSchema.safeParse({ total_seats: 60 }).success, true);
});

test("event params only accept positive numeric IDs", () => {
  assert.equal(eventIdParamsValidationSchema.parse({ id: "12" }).id, 12);
  assert.equal(eventIdParamsValidationSchema.safeParse({ id: "abc" }).success, false);
  assert.equal(eventIdParamsValidationSchema.safeParse({ id: "0" }).success, false);
});
