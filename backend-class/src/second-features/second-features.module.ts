import { Module } from '@nestjs/common';
import { SecondFeaturesService } from './second-features.service.js';
import { SecondFeaturesController } from './second-features.controller.js';

@Module({
  controllers: [SecondFeaturesController],
  providers: [SecondFeaturesService],
})
export class SecondFeaturesModule {}
