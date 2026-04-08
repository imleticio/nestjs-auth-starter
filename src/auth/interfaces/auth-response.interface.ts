import type { PublicUser } from '../../users/entities/user.entity';

export interface AuthResponse {
  user: PublicUser;
  token: string;
}
