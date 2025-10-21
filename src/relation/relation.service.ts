import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import mongoose, { Model } from "mongoose";
import { relation, RelationDocument } from "./models/relation.model";
import { CreateRelationDto } from "./dto/create-relation.dto";
import { UpdateRelationDto } from "./dto/update-relation.dto";

@Injectable()
export class RelationService {
  constructor(
    @InjectModel(relation.name)
    private readonly relationModel: Model<RelationDocument>
  ) {}

  async create(createRelationDto: CreateRelationDto): Promise<relation> {
    return this.relationModel.create(createRelationDto);
  }

  async findAll(): Promise<relation[]> {
    return this.relationModel.find().exec();
  }

  async findOne(id: string): Promise<relation> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const group = await this.relationModel.findById(id).exec();
    if (!group) throw new NotFoundException(`Group #${id} not found`);

    return group;
  }

  async update(id: string, updateRelationDto: UpdateRelationDto): Promise<relation> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const updated = await this.relationModel
      .findByIdAndUpdate(id, updateRelationDto, { new: true })
      .exec();

    if (!updated) throw new NotFoundException(`Group #${id} not found`);

    return updated;
  }

  async remove(id: string): Promise<relation> {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new BadRequestException("Invalid ID");
    }

    const deleted = await this.relationModel.findByIdAndDelete(id).exec();
    if (!deleted) throw new NotFoundException(`Group #${id} not found`);

    return deleted;
  }
}
