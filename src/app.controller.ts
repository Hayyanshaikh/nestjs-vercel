import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('users')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getAll() {
    return this.appService.getUsers();
  }

  @Post()
  create(@Body() body: { name: string; email: string }) {
    return this.appService.createUser(body.name, body.email);
  }
}
