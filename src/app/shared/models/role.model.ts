export interface Role {
  id: string;
  name: string;
  description?: string;
  active?: boolean;
  permissions?: string[];
  createdAt?: string;
}

export interface RoleCreate {
  name: string;
  description?: string;
  permissions?: string[];
}

export interface RoleUpdate {
  name?: string;
  description?: string;
  permissions?: string[];
}

export interface Permission {
  id: string;
  name: string;
  code?: string;
  description?: string;
  createdAt?: string;
}

export interface PermissionCreate {
  name: string;
  code?: string;
  description?: string;
}

export interface PermissionUpdate {
  name?: string;
  code?: string;
  description?: string;
}
