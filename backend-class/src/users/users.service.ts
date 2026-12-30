import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User, UserDocument } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly studentModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    // Two friendly checks, so the user learns which field is taken.
    const existingEmail = await this.studentModel.findOne({
      email: createUserDto.email,
    });
    if (existingEmail) throw new BadRequestException('Email already exists');

    const existingUsername = await this.studentModel.findOne({
      username: createUserDto.username,
    });
    if (existingUsername) {
      throw new BadRequestException('Username already exists');
    }

    // 10 = how much work one hash is. Slow on purpose, so guessing is slow too.
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    return this.studentModel.create({
      ...createUserDto,
      password: hashedPassword, // must come after ...createUserDto
    });
  }

  findAll() {
    return this.studentModel.find();
  }

  // Still the generated placeholders. You finish them in a later lesson.
  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}