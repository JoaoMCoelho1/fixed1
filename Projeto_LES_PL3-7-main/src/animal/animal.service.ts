import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnimalService {
  constructor(private prisma: PrismaService) {}

  create(data: { nome: string; especie: string; donoId: number }) {
    return this.prisma.animal.create({ data });
  }

  findAll() {
    return this.prisma.animal.findMany({
      include: { dono: true },
    });
  }
}
