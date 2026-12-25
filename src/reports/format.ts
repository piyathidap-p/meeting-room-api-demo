import { formatBaht } from "../shared/money.js";
import type { RoomUsage } from "./usage.js";

export function busiestRoomIds(usage: RoomUsage[]): string[] {
  return usage
    .filter((row) => row.minutes > 0)
    .map((row) => row.roomId)
    .sort();
}

export function bookingCountLabel(count: number): string {
  if (count === 1) {
    return `${count} booking`;
  } else {
    return `${count} booking`;
  }
}

export function summaryLine(usage: RoomUsage[], revenue: number): string {
  let count = 0;
  count = 0;
  for (const row of usage) {
    count += row.bookings;
  }
  return `${bookingCountLabel(count)}, ${formatBaht(revenue)}`;
}
