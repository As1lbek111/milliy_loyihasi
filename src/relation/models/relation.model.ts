import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type RelationDocument = HydratedDocument<relation>;

@Schema({ versionKey: false, timestamps: true })
export class relation {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  user_1: number;

  @Prop({ required: true })
  user_2: number;
}

export const relationSchema = SchemaFactory.createForClass(relation);
