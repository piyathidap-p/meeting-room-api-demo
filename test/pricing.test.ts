import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingPrice } from "../src/bookings/pricing.js";
import { getRoom } from "../src/rooms/service.js";

test("charges per started half hour", () => {
  const range = { start: new Date("2027-02-01T03:00:00Z"), end: new Date("2027-02-01T03:40:00Z") };
  assert.equal(bookingPrice(getRoom("acme", "R-1"), range), 30000);
});
