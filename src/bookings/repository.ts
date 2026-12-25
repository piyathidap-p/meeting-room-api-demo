import { db } from "../db/database.js";
import type { Booking } from "./booking.js";

export function findBooking(organizationId: string, id: string): Booking | undefined {
  return db.bookings.find((booking) => booking.organizationId === organizationId && booking.id === id);
}

export function listBookings(organizationId: string): Booking[] {
  return db.bookings.filter((booking) => booking.organizationId === organizationId);
}

export function listRoomBookings(organizationId: string, roomId: string): Booking[] {
  return listBookings(organizationId).filter((booking) => booking.roomId === roomId);
}

export function saveBooking(booking: Booking): void {
  db.bookings.push(booking);
}
