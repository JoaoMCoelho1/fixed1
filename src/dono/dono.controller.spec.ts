import { Test, TestingModule } from '@nestjs/testing';
import { DonoController } from './dono.controller';

describe('DonoController', () => {
  let controller: DonoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DonoController],
    }).compile();

    controller = module.get<DonoController>(DonoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
