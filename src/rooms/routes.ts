import { readJson } from "../http/body.js";
import type { Route } from "../http/router.js";
import { createRoom, deactivateRoom, getActiveRooms, getRoom, type NewRoom } from "./service.js";

export const roomRoutes: Route[] = [
  { method: "GET", pattern: /^\/rooms$/, handler: ({ user }) => getActiveRooms(user.organizationId) },
  { method: "GET", pattern: /^\/rooms\/([\w-]+)$/, handler: ({ user, params }) => getRoom(user.organizationId, params[0]) },
  { method: "POST", pattern: /^\/rooms$/, handler: async ({ user, request }) => createRoom(user, (await readJson(request)) as unknown as NewRoom) },
  { method: "DELETE", pattern: /^\/rooms\/([\w-]+)$/, handler: ({ user, params }) => deactivateRoom(user, params[0]) },
];
