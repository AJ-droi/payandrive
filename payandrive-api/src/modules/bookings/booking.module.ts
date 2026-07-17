import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OutboxEvent } from '../../common/events/outbox-event.entity';
import { VehicleModule } from '../vehicles/vehicle.module';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { Booking } from './entities/booking.entity';
import { BookingLock } from './entities/booking-lock.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Booking, BookingLock, OutboxEvent]), VehicleModule],
  controllers: [BookingController],
  providers: [BookingService],
  exports: [BookingService],
})
export class BookingModule {}
