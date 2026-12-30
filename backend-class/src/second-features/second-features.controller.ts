import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SecondFeaturesService } from './second-features.service.js';
import { CreateSecondFeatureDto } from './dto/create-second-feature.dto.js';
import { UpdateSecondFeatureDto } from './dto/update-second-feature.dto.js';

@Controller('second-features')
export class SecondFeaturesController {
  constructor(private readonly secondFeaturesService: SecondFeaturesService) {}

  @Post()
  create(@Body() createSecondFeatureDto: CreateSecondFeatureDto) {
    return this.secondFeaturesService.create(createSecondFeatureDto);
  }

  @Get()
  findAll() {
    return this.secondFeaturesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.secondFeaturesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSecondFeatureDto: UpdateSecondFeatureDto) {
    return this.secondFeaturesService.update(+id, updateSecondFeatureDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.secondFeaturesService.remove(+id);
  }
}
