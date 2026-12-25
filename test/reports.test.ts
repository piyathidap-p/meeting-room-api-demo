import assert from "node:assert/strict";
import { test } from "node:test";
import { revenue } from "../src/reports/revenue.js";
import { roomUsage } from "../src/reports/usage.js";

test("ignores cancelled bookings", () => {
  assert.equal(roomUsage("acme").find((row) => row.roomId === "R-2")?.bookings, 0);
  assert.equal(revenue("acme"), 190000);
});
