import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminModule } from './admin/admin.module';
import { UserAuthModule } from './auth/user-auth.module';
import { UserModule } from "./users/users.module";
import { AuthModule } from './auth admin/auth.module';
import { RegionModule } from './region/region.module';
import { DistrictModule } from './district/district.module';
import { RelationModule } from './relation/relation.module';
import { ChatModule } from './chat/chat.module';
import { GroupUsersModule } from './group-users/group-users.module';
import { GroupModule } from './group/group.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGO_URI!),
    AdminModule,
    UserAuthModule,
    UserModule,
    AuthModule,
    RegionModule,
    DistrictModule,
    RelationModule,
    ChatModule,
    GroupUsersModule,
    GroupModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
