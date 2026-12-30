import { Test, TestingModule } from '@nestjs/testing';
import { SecondFeaturesController } from './second-features.controller.js';
import { SecondFeaturesService } from './second-features.service.js';

describe('SecondFeaturesController', () => {
  let controller: SecondFeaturesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SecondFeaturesController],
      providers: [SecondFeaturesService],
    }).compile();

    controller = module.get<SecondFeaturesController>(SecondFeaturesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
