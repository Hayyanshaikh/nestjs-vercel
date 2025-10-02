import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

@Injectable()
export class AppService {
  async getUsers() {
    return prisma.user.findMany();
  }

  async createUser(name: string, email: string) {
    return prisma.user.create({
      data: { name, email },
    });
  }
}
