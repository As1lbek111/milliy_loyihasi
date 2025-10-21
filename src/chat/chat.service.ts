import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";
import { Chat, ChatDocument } from "./models/chat.model";
import { CreateChatDto } from "./dto/create-chat.dto";
import { UpdateChatDto } from "./dto/update-chat.dto";

@Injectable()
export class ChatService {
  constructor(
    @InjectModel(Chat.name) private readonly chatModel: Model<ChatDocument>
  ) {}

  async create(createChatDto: CreateChatDto): Promise<Chat> {
    return this.chatModel.create(createChatDto);
  }

  async findAll(): Promise<Chat[]> {
    return this.chatModel.find().exec();
  }

  async findOne(id: string): Promise<Chat> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const chat = await this.chatModel.findById(id).exec();
    if (!chat) throw new NotFoundException(`Chat #${id} not found`);

    return chat;
  }

  async update(id: string, updateChatDto: UpdateChatDto): Promise<Chat> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const updated = await this.chatModel
      .findByIdAndUpdate(id, updateChatDto, { new: true })
      .exec();

    if (!updated) throw new NotFoundException(`Chat #${id} not found`);

    return updated;
  }

  async remove(id: string): Promise<Chat> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const deleted = await this.chatModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException(`Chat #${id} not found`);

    return deleted;
  }
}
