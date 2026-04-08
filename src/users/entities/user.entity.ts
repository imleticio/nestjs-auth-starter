export const DEFAULT_USER_ROLES = ['user'];

export class User {
  id: string;
  email: string;
  password: string;
  fullName: string;
  isActive: boolean;
  roles: string[];

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}

export type PublicUser = Omit<User, 'password'>;
