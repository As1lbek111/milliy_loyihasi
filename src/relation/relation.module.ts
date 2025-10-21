import { Module } from '@nestjs/common';
import { RelationService } from './relation.service';
import { RelationController } from './relation.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { relation, relationSchema } from './models/relation.model';

@Module({
  imports: [
      MongooseModule.forFeature([{ name: relation.name, schema: relationSchema }]),
    ],
  controllers: [RelationController],
  providers: [RelationService],
})
export class RelationModule {}
