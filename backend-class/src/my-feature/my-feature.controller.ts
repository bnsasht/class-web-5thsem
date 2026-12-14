import { Controller, Get, Post, Body } from '@nestjs/common';
import { MyFeatureService } from './my-feature.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

 
@Controller('my-feature') // localhost<PORT>/my-feature // prefix
export class MyFeatureController {
    constructor(private readonly myFeatureService: MyFeatureService) {}

  @Get('/show') // localhost<PORT>/my-feature/show
  getSomething() {
    return 'Hello from my feature';
  }
 
  @Get("/") // localhost<PORT>/my-feature/
  getAllUsers() {
    return this.myFeatureService.getUser();
   
  }
 
  @Post("/") // localhost<PORT>/my-feature/
  createUser(
    @Body() userData: CreateUserDto, // client body
  ){
    return this.myFeatureService.createUser(userData);
  }

  getUserById(id: string) {
  return { message: `User with id ${id}` };
}

updateUser(id: string, userData: UpdateUserDto) {
  return { message: `User ${id} updated`, data: userData };
}

deleteUser(id: string) {
  return id === '123' ? 'Deleted' : 'Not Deleted';
}
 
}