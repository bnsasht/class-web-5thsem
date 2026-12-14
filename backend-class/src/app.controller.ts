import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/greet')
  getGreet(): string {
    return "Hello from greeting"
  }

  @Get('/greet/:name')
  getGreetWithName(@Param('name') name: string) {
    return "hello" + name
  } 

  @Post('/create/new/:uuid')
  createSomething(
    @Param('uuid') anyId: string,
    @Body() body: { name: string; age: number } //how client sends data
  ){
    return {
      "id": anyId,
      "name": body.name,
      "age": body.age
    }
  }
}
