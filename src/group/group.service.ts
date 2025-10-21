import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";
import { Group, GroupDocument } from "./models/group.model";
import { CreateGroupDto } from "./dto/create-group.dto";
import { UpdateGroupDto } from "./dto/update-group.dto";

@Injectable()
export class GroupService {
  constructor(
    @InjectModel(Group.name)
    private readonly groupModel: Model<GroupDocument>
  ) {}

  async create(createGroupDto: CreateGroupDto): Promise<Group> {
    return this.groupModel.create(createGroupDto);
  }

  async findAll(): Promise<Group[]> {
    return this.groupModel.find().exec();
  }

  async findOne(id: string): Promise<Group> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const group = await this.groupModel.findById(id).exec();
    if (!group) throw new NotFoundException(`Group #${id} not found`);

    return group;
  }

  async update(id: string, updateGroupDto: UpdateGroupDto): Promise<Group> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const updated = await this.groupModel
      .findByIdAndUpdate(id, updateGroupDto, { new: true })
      .exec();

    if (!updated) throw new NotFoundException(`Group #${id} not found`);

    return updated;
  }

  async remove(id: string): Promise<Group> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const deleted = await this.groupModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException(`Group #${id} not found`);

    return deleted;
  }
}
