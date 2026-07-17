import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { VehicleService } from './vehicle.service';

@Controller('cars')
export class VehicleController {
  constructor(private readonly vehicleService: VehicleService) {}

  @Get()
  list(@Query('city') city?: string, @Query('type') type?: string) {
    return this.vehicleService.list(city, type);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.vehicleService.getById(id);
  }

  @Post()
  create(@Body() dto: CreateVehicleDto) {
    return this.vehicleService.create(dto);
  }
}
