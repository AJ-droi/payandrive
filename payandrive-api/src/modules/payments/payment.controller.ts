import { Body, Controller, Post } from '@nestjs/common';
import { CreatePaymentLinkDto } from './dto/create-payment-link.dto';
import { PaymentService } from './payment.service';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('link')
  createLink(@Body() dto: CreatePaymentLinkDto) {
    return this.paymentService.generateLink(dto);
  }

  @Post('webhook')
  webhook(@Body() payload: { reference: string; status: string }) {
    return this.paymentService.webhook(payload);
  }
}
