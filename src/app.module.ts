import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    MongooseModule.forRoot(
      'YOUR_MONGODB_CONNECTION_STRING',
    ),
    UsersModule,
  ],
})
export class AppModule {}