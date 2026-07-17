import { IsIn, IsUUID } from 'class-validator';

export class CreatePaymentLinkDto {
  @IsUUID()
  bookingId!: string;

  @IsIn(['paystack', 'flutterwave'])
  provider!: 'paystack' | 'flutterwave';
}
