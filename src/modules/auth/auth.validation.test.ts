import test from "node:test";
import assert from "node:assert/strict";
import { loginValidationSchema, signupValidationSchema } from "./auth.validation";

test("signup defaults role only when the service receives an optional role", () => {
  const result = signupValidationSchema.parse({
    name: "  Sarah Connor  ",
    email: "sarah@eventhive.com",
    password: "securePassword123",
  });
  assert.equal(result.name, "Sarah Connor");
  assert.equal(result.role, undefined);
});

test("signup rejects unsupported roles", () => {
  assert.equal(
    signupValidationSchema.safeParse({
      name: "Sarah",
      email: "sarah@eventhive.com",
      password: "securePassword123",
      role: "admin",
    }).success,
    false
  );
});

test("login validates email and password", () => {
  assert.equal(
    loginValidationSchema.safeParse({
      email: "not-an-email",
      password: "",
    }).success,
    false
  );
});
