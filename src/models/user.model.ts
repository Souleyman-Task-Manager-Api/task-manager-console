export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  createdAt: Date;
  isActive: boolean;
}

export interface CreateUserPayload {
  username: string;
  email: string;
  role?: UserRole;
}
