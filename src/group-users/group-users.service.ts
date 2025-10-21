import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";
import { GroupUser, GroupUserDocument } from "./models/group-user.model";
import { CreateGroupUserDto } from "./dto/create-group-user.dto";
import { UpdateGroupUserDto } from "./dto/update-group-user.dto";

@Injectable()
export class GroupUsersService {
  constructor(
    @InjectModel(GroupUser.name)
    private readonly groupUserModel: Model<GroupUserDocument>
  ) {}

  async create(dto: CreateGroupUserDto): Promise<GroupUserDocument> {
    return this.groupUserModel.create(dto);
  }

  async findAll(): Promise<GroupUserDocument[]> {
    return this.groupUserModel.find().exec();
  }

  async findOne(id: string): Promise<GroupUserDocument> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const group = await this.groupUserModel.findById(id).exec();
    if (!group) throw new NotFoundException(`Group #${id} not found`);

    return group;
  }

  async update(
    id: string,
    dto: UpdateGroupUserDto
  ): Promise<GroupUserDocument> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const updated = await this.groupUserModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();

    if (!updated) throw new NotFoundException(`Group #${id} not found`);

    return updated;
  }

  async remove(id: string): Promise<GroupUserDocument> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const deleted = await this.groupUserModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException(`Group #${id} not found`);

    return deleted;
  }
}
