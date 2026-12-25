import { invalid, notFound } from "../shared/errors.js";
import { nextId } from "../shared/id.js";
import { requireAdmin } from "../users/service.js";
import type { User } from "../users/user.js";
import { findRoom, listRooms, saveRoom } from "./repository.js";
import type { Room } from "./room.js";

export type NewRoom = Pick<Room, "name" | "floor" | "capacity" | "hourlyRate" | "equipment">;

export function getRoom(organizationId: string, id: string): Room {
  const room = findRoom(organizationId, id);
  if (!room) throw notFound("Room");
  return room;
}

export function getActiveRooms(organizationId: string): Room[] {
  return listRooms(organizationId).filter((room) => room.active);
}

export function createRoom(actor: User, input: NewRoom): Room {
  requireAdmin(actor);
  if (!input.name?.trim()) throw invalid("name is required");
  if (!Number.isInteger(input.capacity) || input.capacity < 1) throw invalid("capacity must be a positive integer");
  const room: Room = { ...input, id: nextId("R"), organizationId: actor.organizationId, active: true };
  saveRoom(room);
  return room;
}

export function deactivateRoom(actor: User, id: string): Room {
  requireAdmin(actor);
  const room = getRoom(actor.organizationId, id);
  room.active = false;
  return room;
}
