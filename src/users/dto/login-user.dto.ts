import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginUserDto {
  @IsEmail({}, { message: "Invalid email or password" })
  email: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(6, {
    message: "Password length cannot be less than 6 chars",
  })
  password: string;
}
