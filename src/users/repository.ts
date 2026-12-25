import { db } from "../db/database.js";
import type { User } from "./user.js";

export function findUser(organizationId: string, id: string): User | undefined {
  return db.users.find((user) => user.organizationId === organizationId && user.id === id);
}

export function listUsers(organizationId: string): User[] {
  return db.users.filter((user) => user.organizationId === organizationId);
}
