import type { Booking, BookingStatus } from "../bookings/booking.js";
import type { Room } from "../rooms/room.js";
import type { Database } from "./database.js";

function room(id: string, organizationId: string, name: string, floor: number, capacity: number, hourlyRate: number, equipment: string[]): Room {
  return { id, organizationId, name, floor, capacity, hourlyRate, equipment, active: true };
}

function booking(id: string, organizationId: string, roomId: string, userId: string, title: string, start: string, end: string, status: BookingStatus): Booking {
  return { id, organizationId, roomId, userId, title, start: new Date(start), end: new Date(end), attendees: 4, status, isCancelled: status === "cancelled" };
}

export function seed(): Database {
  return {
    organizations: [
      { id: "acme", name: "Acme", openingHour: 8, closingHour: 20 },
      { id: "globex", name: "Globex", openingHour: 9, closingHour: 18 },
    ],
    users: [
      { id: "U-1", organizationId: "acme", name: "Anan", email: "anan@acme.example", role: "admin" },
      { id: "U-2", organizationId: "acme", name: "Bua", email: "bua@acme.example", role: "member" },
      { id: "U-3", organizationId: "globex", name: "Chai", email: "chai@globex.example", role: "member" },
    ],
    rooms: [
      room("R-1", "acme", "Bangkok", 3, 8, 30000, ["tv", "whiteboard"]),
      room("R-2", "acme", "Chiang Mai", 3, 4, 15000, ["whiteboard"]),
      room("R-3", "acme", "Phuket", 5, 20, 80000, ["projector", "video-call"]),
      room("R-4", "globex", "Atlas", 1, 10, 40000, ["tv", "video-call"]),
    ],
    bookings: [
      booking("B-1", "acme", "R-1", "U-2", "Sprint planning", "2027-01-11T03:00:00Z", "2027-01-11T04:00:00Z", "confirmed"),
      booking("B-2", "acme", "R-3", "U-1", "All hands", "2027-01-11T06:00:00Z", "2027-01-11T08:00:00Z", "confirmed"),
      booking("B-3", "acme", "R-2", "U-2", "1:1", "2027-01-12T02:00:00Z", "2027-01-12T02:30:00Z", "cancelled"),
      booking("B-4", "globex", "R-4", "U-3", "Demo", "2027-01-11T03:00:00Z", "2027-01-11T05:00:00Z", "pending"),
    ],
  };
}
