import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, UserDocument } from './users.schma.js';
import { CreateUserDto } from './dto/create-user.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  // POST - Create User
  async create(createUserDto: CreateUserDto) {
    const newUser = new this.userModel(createUserDto);

    return await newUser.save();
  }

  // GET - Find All Users
  async findAll() {
    return await this.userModel.find().exec();
  }
}