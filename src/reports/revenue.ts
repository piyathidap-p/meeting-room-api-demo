import { bookingPrice } from "../bookings/pricing.js";
import { db } from "../db/database.js";

export function revenue(organizationId: string): number {
  let total = 0;
  for (const booking of db.bookings) {
    if (booking.organizationId !== organizationId || booking.isCancelled) continue;
    const room = db.rooms.find((candidate) => candidate.id === booking.roomId);
    if (room) total += bookingPrice(room, booking);
  }
  return total;
}
