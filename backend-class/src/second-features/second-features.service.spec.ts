import { Test, TestingModule } from '@nestjs/testing';
import { SecondFeaturesService } from './second-features.service.js';

describe('SecondFeaturesService', () => {
  let service: SecondFeaturesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SecondFeaturesService],
    }).compile();

    service = module.get<SecondFeaturesService>(SecondFeaturesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
