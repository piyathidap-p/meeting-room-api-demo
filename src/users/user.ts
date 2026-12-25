export type Role = "member" | "admin";

export interface User {
  id: string;
  organizationId: string;
  name: string;
  email: string;
  role: Role;
}
