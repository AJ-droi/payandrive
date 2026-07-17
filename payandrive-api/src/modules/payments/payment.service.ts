import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingStatus } from '../../common/enums/booking-status.enum';
import { OutboxEvent } from '../../common/events/outbox-event.entity';
import { BookingService } from '../bookings/booking.service';
import { CreatePaymentLinkDto } from './dto/create-payment-link.dto';
import { Payment } from './entities/payment.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,
    @InjectRepository(OutboxEvent)
    private readonly outboxRepo: Repository<OutboxEvent>,
    private readonly bookingService: BookingService,
  ) {}

  async generateLink(dto: CreatePaymentLinkDto) {
    const booking = await this.bookingService.getById(dto.bookingId);
    if (!booking) throw new NotFoundException('Booking not found');

    const reference = `pay_${Date.now()}`;
    const payment = await this.paymentRepo.save(
      this.paymentRepo.create({
        bookingId: booking.id,
        provider: dto.provider,
        reference,
        amount: booking.amount,
        status: 'pending',
      }),
    );

    return {
      paymentId: payment.id,
      reference,
      url: `https://payments.example.com/checkout/${reference}`,
    };
  }

  async webhook(payload: { reference: string; status: string }) {
    const payment = await this.paymentRepo.findOneBy({ reference: payload.reference });
    if (!payment) throw new NotFoundException('Payment reference not found');

    payment.status = payload.status;
    await this.paymentRepo.save(payment);

    if (payload.status === 'success') {
      await this.bookingService.update(payment.bookingId, { status: BookingStatus.PAID });
      await this.outboxRepo.save(
        this.outboxRepo.create({
          eventType: 'PAYMENT_SUCCESS',
          payload: { bookingId: payment.bookingId, paymentReference: payment.reference },
        }),
      );
    }

    return { ok: true };
  }
}
