import { OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from '../../users/dto/create-user.dto.js';

// All the rules of CreateUserDto, without `role`.
// A visitor who sends "role": "admin" is not refused. The field is not in this
// DTO, so whitelist: true in main.ts removes it, and the schema sets 'user'.
export class RegisterDto extends OmitType(CreateUserDto, ['role'] as const) {}