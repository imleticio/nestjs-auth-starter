import { Transform, type TransformFnParams } from 'class-transformer';
import {
  IsEmail,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

export class RegisterDto {
  @Transform(({ value }: TransformFnParams) => normalizeEmailTransform(value))
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(64)
  @Matches(PASSWORD_REGEX, {
    message:
      'password must contain at least one uppercase letter, one lowercase letter and one number',
  })
  password: string;

  @Transform(({ value }: TransformFnParams) => trimStringTransform(value))
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  fullName: string;
}

function normalizeEmailTransform(value: unknown): string | undefined | null {
  if (typeof value !== 'string') {
    return value as undefined | null;
  }

  return value.trim().toLowerCase();
}

function trimStringTransform(value: unknown): string | undefined | null {
  if (typeof value !== 'string') {
    return value as undefined | null;
  }

  return value.trim();
}
