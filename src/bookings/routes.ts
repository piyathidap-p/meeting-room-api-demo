import { readJson } from "../http/body.js";
import type { Route } from "../http/router.js";
import { invalid } from "../shared/errors.js";
import { parseDate } from "../shared/time.js";
import { cancelBooking, createBooking, myBookings, type NewBooking } from "./service.js";

function toNewBooking(body: Record<string, unknown>): NewBooking {
  if (typeof body.roomId !== "string" || typeof body.title !== "string") throw invalid("roomId and title are required");
  return {
    roomId: body.roomId,
    title: body.title,
    start: parseDate(body.start, "start"),
    end: parseDate(body.end, "end"),
    attendees: Number(body.attendees ?? 1),
  };
}

export const bookingRoutes: Route[] = [
  { method: "GET", pattern: /^\/bookings$/, handler: ({ user }) => myBookings(user) },
  { method: "POST", pattern: /^\/bookings$/, handler: async ({ user, request }) => createBooking(user, toNewBooking(await readJson(request))) },
  { method: "DELETE", pattern: /^\/bookings\/([\w-]+)$/, handler: ({ user, params }) => cancelBooking(user, params[0]) },
];
