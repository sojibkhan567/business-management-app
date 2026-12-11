export type Role = "super_admin" | "admin" | "manager" | "employee";

export type OrgStatus = "pending" | "approved" | "suspended" | "rejected";

export interface Organization {
  id: string;
  name: string;
  slug: string;
  status: OrgStatus;
}

export interface AuthUser {
  id: string;
  role: Role;
  name: string;
  email: string;
  profileImageUrl: string;
  status: string;
  organization: Organization | null; // null only for super_admin
}
