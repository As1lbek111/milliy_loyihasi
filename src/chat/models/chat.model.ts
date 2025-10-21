import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ChatDocument = HydratedDocument<Chat>;

@Schema({ versionKey: false, timestamps: true })
export class Chat {
  @Prop({ required: true })
  user_1Id: number;

  @Prop({ required: true })
  user_2Id: number;

}

export const ChatSchema = SchemaFactory.createForClass(Chat);
