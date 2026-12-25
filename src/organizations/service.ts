import { notFound } from "../shared/errors.js";
import type { Organization } from "./organization.js";
import { findOrganization } from "./repository.js";

export function getOrganization(id: string): Organization {
  const organization = findOrganization(id);
  if (!organization) throw notFound("Organization");
  return organization;
}
