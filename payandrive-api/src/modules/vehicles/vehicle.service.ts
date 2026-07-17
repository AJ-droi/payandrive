import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { Vehicle } from './entities/vehicle.entity';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehicleRepo: Repository<Vehicle>,
  ) {}

  list(city?: string, type?: string) {
    return this.vehicleRepo.find({
      where: {
        ...(city ? { city } : {}),
        ...(type ? { category: type } : {}),
      },
    });
  }

  getById(id: string) {
    return this.vehicleRepo.findOneBy({ id });
  }

  create(dto: CreateVehicleDto) {
    const vehicle = this.vehicleRepo.create({ ...dto, status: 'active' });
    return this.vehicleRepo.save(vehicle);
  }

  async findMatches(params: {
    city?: string;
    budgetMax?: number;
    categories?: string[];
    limit?: number;
  }) {
    const limit = params.limit ?? 3;
    const qb = this.vehicleRepo
      .createQueryBuilder('vehicle')
      .where('vehicle.status = :status', { status: 'active' });

    if (params.city) {
      qb.andWhere('LOWER(vehicle.city) = LOWER(:city)', { city: params.city });
    }

    if (params.categories?.length) {
      qb.andWhere(
        params.categories
          .map((_, index) => `LOWER(vehicle.category) LIKE LOWER(:category${index})`)
          .join(' OR '),
        Object.fromEntries(
          params.categories.map((category, index) => [`category${index}`, `%${category}%`]),
        ),
      );
    }

    if (typeof params.budgetMax === 'number' && Number.isFinite(params.budgetMax)) {
      qb.andWhere('vehicle.dailyRate <= :budgetMax', { budgetMax: params.budgetMax });
      qb.orderBy('vehicle.dailyRate', 'ASC');
    } else {
      qb.orderBy('vehicle.dailyRate', 'ASC');
    }

    const matches = await qb.limit(limit).getMany();
    if (matches.length > 0) {
      return matches;
    }

    return this.vehicleRepo.find({
      where: {
        status: 'active',
        ...(params.city ? { city: ILike(params.city) } : {}),
      },
      order: { dailyRate: 'ASC' },
      take: limit,
    });
  }
}
