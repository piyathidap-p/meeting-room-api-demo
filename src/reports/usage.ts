import { db } from "../db/database.js";
import { durationMinutes } from "../shared/time.js";

export interface RoomUsage {
  roomId: string;
  bookings: number;
  minutes: number;
}

export function roomUsage(organizationId: string): RoomUsage[] {
  return db.rooms
    .filter((room) => room.organizationId === organizationId)
    .map((room) => {
      const active = db.bookings.filter(
        (booking) => booking.organizationId === organizationId && booking.roomId === room.id && !booking.isCancelled,
      );
      const minutes = active.reduce((total, booking) => total + durationMinutes(booking), 0);
      return { roomId: room.id, bookings: active.length, minutes };
    });
}
