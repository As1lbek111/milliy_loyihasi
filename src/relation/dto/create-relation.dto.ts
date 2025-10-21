import { IsNotEmpty } from "class-validator";

export class CreateRelationDto {
  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  user_1: number;

  @IsNotEmpty()
  user_2: number;
}
