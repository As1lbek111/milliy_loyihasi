import { IsNotEmpty } from "class-validator";

export class CreateChatDto {
  @IsNotEmpty()
  user_1Id: number;

  @IsNotEmpty()
  user_2Id: number;
}
