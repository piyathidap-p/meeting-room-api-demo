import type { IncomingMessage } from "node:http";
import type { User } from "../users/user.js";

export interface RequestContext {
  request: IncomingMessage;
  user: User;
  params: string[];
}

export interface Route {
  method: string;
  pattern: RegExp;
  handler: (context: RequestContext) => unknown;
}
