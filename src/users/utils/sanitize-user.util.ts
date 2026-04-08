import type { PublicUser, User } from '../entities/user.entity';

export function sanitizeUser(user: User): PublicUser {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    isActive: user.isActive,
    roles: [...user.roles],
  };
}
