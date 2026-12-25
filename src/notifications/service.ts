import type { Booking } from "../bookings/booking.js";
import type { User } from "../users/user.js";
import type { Notification } from "./notification.js";
import { bookingBody, bookingSubject } from "./templates.js";

export const outbox: Notification[] = [];

export function notifyBooking(user: User, booking: Booking, event: "confirmed" | "cancelled"): void {
  outbox.push({ userId: user.id, subject: bookingSubject(booking, event), body: bookingBody(booking) });
}
