import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { bookingRoutes } from "./bookings/routes.js";
import { currentUser } from "./http/context.js";
import { reportRoutes } from "./reports/routes.js";
import { roomRoutes } from "./rooms/routes.js";
import { AppError } from "./shared/errors.js";

const routes = [...roomRoutes, ...bookingRoutes, ...reportRoutes];

async function handle(request: IncomingMessage, response: ServerResponse): Promise<void> {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  const [, organizationId, rest] = /^\/orgs\/([\w-]+)(\/.*)$/.exec(pathname) ?? [];
  const route = routes.find((candidate) => candidate.method === request.method && candidate.pattern.test(rest ?? ""));
  if (!route) throw new AppError(404, "Route not found");

  const user = currentUser(request, organizationId);
  const params = route.pattern.exec(rest)!.slice(1);
  const result = await route.handler({ request, user, params });
  response.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(result));
}

export function createApp() {
  return createServer((request, response) => {
    handle(request, response).catch((error: unknown) => {
      const status = error instanceof AppError ? error.statusCode : error instanceof RangeError ? 400 : 500;
      const message = status === 500 ? "Internal error" : (error as Error).message;
      response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify({ error: message }));
    });
  });
}
