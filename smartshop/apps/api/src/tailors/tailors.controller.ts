import { Controller, Get, Query } from '@nestjs/common';
import { TailorsRepository } from './tailors.repository';

@Controller('api/v1/tailors')
export class TailorsController {
  constructor(private readonly tailorsRepo: TailorsRepository) {}

  @Get('nearby')
  async getNearby(
    @Query('lat') lat: string,
    @Query('lng') lng: string,
    @Query('radius_km') radiusKm: string,
    @Query('specialty') specialty?: string,
  ) {
    return this.tailorsRepo.findNearby({
      lat: parseFloat(lat) || 22.5726,
      lng: parseFloat(lng) || 88.3639,
      radiusKm: parseFloat(radiusKm) || 10,
      specialty,
      limit: 20,
    });
  }
}
