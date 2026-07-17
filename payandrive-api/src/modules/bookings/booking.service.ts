import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { BookingStatus } from '../../common/enums/booking-status.enum';
import { OutboxEvent } from '../../common/events/outbox-event.entity';
import { VehicleService } from '../vehicles/vehicle.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking } from './entities/booking.entity';
import { BookingLock } from './entities/booking-lock.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
    @InjectRepository(BookingLock)
    private readonly lockRepo: Repository<BookingLock>,
    @InjectRepository(OutboxEvent)
    private readonly outboxRepo: Repository<OutboxEvent>,
    private readonly vehicleService: VehicleService,
  ) {}

  async create(dto: CreateBookingDto) {
    const vehicle = await this.vehicleService.getById(dto.vehicleId);
    if (!vehicle) throw new NotFoundException('Vehicle not found');

    const existingLock = await this.lockRepo.findOne({
      where: { vehicleId: dto.vehicleId, expiresAt: MoreThan(new Date()) },
    });
    if (existingLock) {
      throw new BadRequestException('Vehicle currently locked for reservation');
    }

    await this.lockRepo.save(
      this.lockRepo.create({
        vehicleId: dto.vehicleId,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      }),
    );

    const days = Math.max(1, this.diffDays(dto.pickupDate, dto.returnDate));
    const amount = Number(vehicle.dailyRate) * days;

    const booking = await this.bookingRepo.save(
      this.bookingRepo.create({
        ...dto,
        amount,
        status: BookingStatus.PENDING_PAYMENT,
      }),
    );

    await this.outboxRepo.save(
      this.outboxRepo.create({
        eventType: 'BOOKING_CREATED',
        payload: { bookingId: booking.id, customerId: booking.customerId, amount },
      }),
    );

    return booking;
  }

  getById(id: string) {
    return this.bookingRepo.findOneBy({ id });
  }

  async update(id: string, dto: UpdateBookingDto) {
    const booking = await this.bookingRepo.findOneBy({ id });
    if (!booking) throw new NotFoundException('Booking not found');

    if (dto.status) {
      booking.status = dto.status;
    }

    return this.bookingRepo.save(booking);
  }

  async cancel(id: string) {
    const booking = await this.bookingRepo.findOneBy({ id });
    if (!booking) throw new NotFoundException('Booking not found');

    booking.status = BookingStatus.CANCELLED;
    const saved = await this.bookingRepo.save(booking);

    await this.outboxRepo.save(
      this.outboxRepo.create({
        eventType: 'BOOKING_CANCELLED',
        payload: { bookingId: booking.id, customerId: booking.customerId },
      }),
    );

    return saved;
  }

  private diffDays(start: string, end: string): number {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const ms = endDate.getTime() - startDate.getTime();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  }
}
