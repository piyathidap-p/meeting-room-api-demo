import type { Room } from "../rooms/room.js";
import { durationMinutes, type TimeRange } from "../shared/time.js";

export function bookingPrice(room: Room, range: TimeRange): number {
  const halfHours = Math.ceil(durationMinutes(range) / 30);
  return Math.round((room.hourlyRate * halfHours) / 2);
}
