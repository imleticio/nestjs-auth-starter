import { Transform, type TransformFnParams } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @Transform(({ value }: TransformFnParams) => normalizeEmailTransform(value))
  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}

function normalizeEmailTransform(value: unknown): string | undefined | null {
  if (typeof value !== 'string') {
    return value as undefined | null;
  }

  return value.trim().toLowerCase();
}
