import type { Booking } from "../bookings/booking.js";

export function bookingSubject(booking: Booking, event: "confirmed" | "cancelled"): string {
  return `Booking ${event}: ${booking.title}`;
}

export function bookingBody(booking: Booking): string {
  return `${booking.title} from ${booking.start.toISOString()} to ${booking.end.toISOString()}`;
}
