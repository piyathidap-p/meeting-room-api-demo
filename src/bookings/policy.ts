import type { Organization } from "../organizations/organization.js";
import type { Room } from "../rooms/room.js";
import { invalid } from "../shared/errors.js";
import { durationMinutes, type TimeRange } from "../shared/time.js";

const BANGKOK_OFFSET_HOURS = 7;
const MAX_MINUTES = 240;

function localHour(date: Date): number {
  return ((date.getUTCHours() + BANGKOK_OFFSET_HOURS) % 24) + date.getUTCMinutes() / 60;
}

export function assertBookable(organization: Organization, room: Room, range: TimeRange, attendees: number): void {
  const minutes = durationMinutes(range);
  if (minutes <= 0) throw invalid("end must be after start");
  if (minutes > MAX_MINUTES) throw invalid("Bookings are limited to 4 hours");
  if (localHour(range.start) < organization.openingHour || localHour(range.end) > organization.closingHour) {
    throw invalid("Outside opening hours");
  }
  if (!room.active) throw invalid("Room is not active");
  if (attendees > room.capacity) throw invalid("Room is too small");
}
