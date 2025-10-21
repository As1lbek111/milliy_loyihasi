import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type GroupUserDocument = HydratedDocument<GroupUser>;

@Schema({ timestamps: true })
export class GroupUser {
  @Prop({ required: true })
  groupId: number;

  @Prop({ default: "active" })
  userId: number;
}

export const GroupUserSchema = SchemaFactory.createForClass(GroupUser);
