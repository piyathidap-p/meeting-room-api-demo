import assert from "node:assert/strict";
import { test } from "node:test";
import { cancelBooking, createBooking } from "../src/bookings/service.js";
import { getUser } from "../src/users/service.js";

const input = { roomId: "R-2", title: "Review", start: new Date("2027-02-01T03:00:00Z"), end: new Date("2027-02-01T04:00:00Z"), attendees: 3 };

test("rejects an overlapping booking and frees the room after cancel", () => {
  const user = getUser("acme", "U-2");
  const booking = createBooking(user, input);
  assert.throws(() => createBooking(user, input), /already booked/);
  cancelBooking(user, booking.id);
  assert.equal(createBooking(user, input).status, "confirmed");
});

test("cannot book a room of another organization", () => {
  assert.throws(() => createBooking(getUser("globex", "U-3"), input), /Room not found/);
});
