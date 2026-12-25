import { notifyBooking } from "../notifications/service.js";
import { getOrganization } from "../organizations/service.js";
import { getRoom } from "../rooms/service.js";
import { conflict, forbidden, notFound } from "../shared/errors.js";
import { nextId } from "../shared/id.js";
import type { User } from "../users/user.js";
import { hasConflict } from "./availability.js";
import type { Booking } from "./booking.js";
import { assertBookable } from "./policy.js";
import { findBooking, listBookings, saveBooking } from "./repository.js";

export type NewBooking = Pick<Booking, "roomId" | "title" | "start" | "end" | "attendees">;

export function createBooking(actor: User, input: NewBooking): Booking {
  const organization = getOrganization(actor.organizationId);
  const room = getRoom(actor.organizationId, input.roomId);
  assertBookable(organization, room, input, input.attendees);
  if (hasConflict(actor.organizationId, room.id, input)) throw conflict("Room is already booked");

  const booking: Booking = {
    ...input,
    id: nextId("B"),
    organizationId: actor.organizationId,
    userId: actor.id,
    status: "confirmed",
    isCancelled: false,
  };
  saveBooking(booking);
  notifyBooking(actor, booking, "confirmed");
  return booking;
}

export function cancelBooking(actor: User, id: string): Booking {
  const booking = findBooking(actor.organizationId, id);
  if (!booking) throw notFound("Booking");
  if (booking.userId !== actor.id && actor.role !== "admin") throw forbidden("Not your booking");
  booking.status = "cancelled";
  booking.isCancelled = true;
  notifyBooking(actor, booking, "cancelled");
  return booking;
}

export function myBookings(actor: User): Booking[] {
  return listBookings(actor.organizationId).filter((booking) => booking.userId === actor.id);
}
