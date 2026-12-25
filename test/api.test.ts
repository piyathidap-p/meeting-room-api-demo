import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { test } from "node:test";
import { createApp } from "../src/app.js";

test("lists only the rooms of the caller's organization", async () => {
  const server = createApp().listen(0);
  const { port } = server.address() as AddressInfo;
  const response = await fetch(`http://127.0.0.1:${port}/orgs/globex/rooms`, { headers: { "x-user-id": "U-3" } });
  const rooms = (await response.json()) as { id: string }[];
  server.close();
  assert.deepEqual(rooms.map((room) => room.id), ["R-4"]);
});
