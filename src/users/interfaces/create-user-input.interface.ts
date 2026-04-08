export interface CreateUserInput {
  email: string;
  password: string;
  fullName: string;
  isActive?: boolean;
  roles?: string[];
}
