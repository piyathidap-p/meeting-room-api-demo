import type { Route } from "../http/router.js";
import { requireAdmin } from "../users/service.js";
import { summaryLine } from "./format.js";
import { revenue } from "./revenue.js";
import { roomUsage } from "./usage.js";

export const reportRoutes: Route[] = [
  {
    method: "GET",
    pattern: /^\/reports\/summary$/,
    handler: ({ user }) => {
      requireAdmin(user);
      const usage = roomUsage(user.organizationId);
      return { usage, summary: summaryLine(usage, revenue(user.organizationId)) };
    },
  },
];
