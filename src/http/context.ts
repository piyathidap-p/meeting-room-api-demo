import type { IncomingMessage } from "node:http";
import { getUser } from "../users/service.js";
import type { User } from "../users/user.js";
import { AppError } from "../shared/errors.js";

/** Demo authentication: the caller names itself in the x-user-id header. */
export function currentUser(request: IncomingMessage, organizationId: string): User {
  const id = request.headers["x-user-id"];
  if (typeof id !== "string") throw new AppError(401, "x-user-id header is required");
  return getUser(organizationId, id);
}
