import { IsNotEmpty } from "class-validator";

export class CreateGroupUserDto {
  @IsNotEmpty()
  groupId: number;

  @IsNotEmpty()
  userId: number;
}