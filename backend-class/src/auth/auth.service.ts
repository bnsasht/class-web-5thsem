import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
  // Comes from UsersModule, because that module exports it.
  constructor(private readonly usersService: UsersService) {}

  async register(dto: RegisterDto) {
    // UsersService already checks for duplicates and hashes the password.
    // We call it, and write nothing twice.
    const user = await this.usersService.create(dto);
    return { success: true, data: user }; // toJSON removes the hash
  }
}