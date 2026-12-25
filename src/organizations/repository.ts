import { db } from "../db/database.js";
import type { Organization } from "./organization.js";

export function findOrganization(id: string): Organization | undefined {
  return db.organizations.find((organization) => organization.id === id);
}
