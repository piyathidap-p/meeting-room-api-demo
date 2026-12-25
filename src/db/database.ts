import type { Booking } from "../bookings/booking.js";
import type { Organization } from "../organizations/organization.js";
import type { Room } from "../rooms/room.js";
import type { User } from "../users/user.js";
import { seed } from "./seed.js";

export interface Database {
  organizations: Organization[];
  users: User[];
  rooms: Room[];
  bookings: Booking[];
}

export const db: Database = seed();
