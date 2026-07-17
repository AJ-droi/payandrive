import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OutboxEvent } from '../../common/events/outbox-event.entity';
import { BookingModule } from '../bookings/booking.module';
import { PaymentController } from './payment.controller';
import { PaymentService } from './payment.service';
import { Payment } from './entities/payment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Payment, OutboxEvent]), BookingModule],
  controllers: [PaymentController],
  providers: [PaymentService],
})
export class PaymentModule {}
