import { Module } from '@nestjs/common';
import { GroupUsersService } from './group-users.service';
import { GroupUsersController } from './group-users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { GroupUser, GroupUserSchema } from './models/group-user.model';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: GroupUser.name, schema: GroupUserSchema }]),
  ],
  controllers: [GroupUsersController],
  providers: [GroupUsersService],
})
export class GroupUsersModule {}
