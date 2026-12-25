import { db } from "../db/database.js";
import type { Room } from "./room.js";

export function findRoom(organizationId: string, id: string): Room | undefined {
  return db.rooms.find((room) => room.organizationId === organizationId && room.id === id);
}

export function listRooms(organizationId: string): Room[] {
  return db.rooms.filter((room) => room.organizationId === organizationId);
}

export function saveRoom(room: Room): void {
  db.rooms.push(room);
}
