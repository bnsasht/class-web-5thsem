import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

// What an ADMIN may send to create a user. It has `role`.
// Visitors get a smaller DTO: RegisterDto (file 12).
export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber: string;

  // @IsOptional: no role is fine, then the schema uses 'user'.
  @IsOptional()
  @IsEnum(['admin', 'user'], {
    message: "Role must be either 'admin' or 'user'",
  })
  role?: string;

  @IsOptional()
  @IsString()
  profilePicture?: string;
}