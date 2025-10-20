import { IsEmail, IsNotEmpty, IsOptional, MinLength } from "class-validator";

export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  user_name: string;

  @IsEmail()
  email: string;

  @MinLength(6)
  password: string;

  @IsOptional()
  phone_number?: string;

  @IsOptional()
  gender?: string;

  @IsOptional()
  bio?: string;

  @IsOptional()
  age?: number;
}
