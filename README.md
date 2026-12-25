# meeting-room-api-demo

A small multi-tenant meeting room booking API written in TypeScript.

| Folder | Contents |
| --- | --- |
| `src/organizations`, `src/users` | Tenants and their members |
| `src/rooms` | Meeting rooms |
| `src/bookings` | Bookings, conflicts, opening hours and pricing (amounts in satang) |
| `src/notifications` | In-memory outbox |
| `src/reports` | Usage and revenue summary |
| `src/http` | Request helpers |
| `test` | Tests, run by CI on every pull request |

```
npm ci
npm test
npm start
curl -H "x-user-id: U-1" http://127.0.0.1:3000/orgs/acme/rooms
```
