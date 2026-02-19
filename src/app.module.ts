import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DonoModule } from './dono/dono.module';
import { PrismaModule } from './prisma/prisma.module';
import { AnimalModule } from './animal/animal.module';

@Module({
  imports: [DonoModule, PrismaModule, AnimalModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
