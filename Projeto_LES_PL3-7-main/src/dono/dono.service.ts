import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DonoService {

  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.dono.findMany();
  }

  async create() {
    return this.prisma.dono.create({
      data: {
        nome: "Teste",
        email: "teste@email.com",
        telefone: "123456789"
      }
    });
  }
}
