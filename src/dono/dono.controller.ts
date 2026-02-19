import { Controller, Get, Post } from '@nestjs/common';
import { DonoService } from './dono.service';

@Controller('donos')
export class DonoController {

  constructor(private readonly donoService: DonoService) {}

  @Get()
  findAll() {
    return this.donoService.findAll();
  }

  @Post()
  create() {
    return this.donoService.create();
  }
}
