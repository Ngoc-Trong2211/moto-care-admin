export interface User {
  id: string;
  username: string;
  email?: string;
  enabled?: boolean;
  roles?: string[];
  createdAt?: string;
}

export interface UserCreate {
  username: string;
  email?: string;
  password: string;
  roles?: string[];
}

export interface UserUpdate {
  username?: string;
  email?: string;
  roles?: string[];
}

export interface ChangePasswordRequest {
  currentPassword?: string;
  newPassword: string;
}
