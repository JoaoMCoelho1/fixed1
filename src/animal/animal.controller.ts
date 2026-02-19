import { Controller, Get, Post, Body } from '@nestjs/common';
import { AnimalService } from './animal.service';

@Controller('animais')
export class AnimalController {
  constructor(private readonly animalService: AnimalService) {}

  @Post()
  create(@Body() body: { nome: string; especie: string; donoId: number }) {
    return this.animalService.create(body);
  }

  @Get()
  findAll() {
    return this.animalService.findAll();
  }
}
