import { forbidden, notFound } from "../shared/errors.js";
import { findUser } from "./repository.js";
import type { User } from "./user.js";

export function getUser(organizationId: string, id: string): User {
  const user = findUser(organizationId, id);
  if (!user) throw notFound("User");
  return user;
}

export function requireAdmin(user: User): void {
  if (user.role !== "admin") throw forbidden("Admin role required");
}
