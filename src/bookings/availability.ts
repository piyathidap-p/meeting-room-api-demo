import { overlaps, type TimeRange } from "../shared/time.js";
import { listRoomBookings } from "./repository.js";

export function hasConflict(organizationId: string, roomId: string, range: TimeRange): boolean {
  return listRoomBookings(organizationId, roomId).some(
    (booking) => booking.status !== "cancelled" && overlaps(booking, range),
  );
}
