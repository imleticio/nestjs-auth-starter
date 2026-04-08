import { BadRequestException, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  DEFAULT_USER_ROLES,
  type PublicUser,
  User,
} from './entities/user.entity';
import type { CreateUserInput } from './interfaces/create-user-input.interface';
import { sanitizeUser } from './utils/sanitize-user.util';

@Injectable()
export class UsersService {
  private readonly users = new Map<string, User>();

  async create(createUserInput: CreateUserInput): Promise<User> {
    const email = this.normalizeEmail(createUserInput.email);
    const existingUser = await this.findByEmail(email);

    if (existingUser) {
      throw new BadRequestException('Email is already in use');
    }

    const user = new User({
      id: randomUUID(),
      email,
      password: createUserInput.password,
      fullName: createUserInput.fullName.trim(),
      isActive: createUserInput.isActive ?? true,
      roles: createUserInput.roles?.length
        ? [...createUserInput.roles]
        : [...DEFAULT_USER_ROLES],
    });

    this.users.set(user.id, user);

    return user;
  }

  async findById(id: string): Promise<User | undefined> {
    return await Promise.resolve(this.users.get(id));
  }

  async findByEmail(email: string): Promise<User | undefined> {
    const normalizedEmail = this.normalizeEmail(email);
    const user = Array.from(this.users.values()).find(
      (storedUser) => storedUser.email === normalizedEmail,
    );

    return await Promise.resolve(user);
  }

  toPublicUser(user: User): PublicUser {
    return sanitizeUser(user);
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }
}
