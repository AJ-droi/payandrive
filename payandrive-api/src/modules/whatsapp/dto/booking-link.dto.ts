import { IsDateString, IsInt, IsString, Min } from 'class-validator';

export class WhatsAppBookingLinkDto {
  @IsString()
  city!: string;

  @IsString()
  vehicleType!: string;

  @IsDateString()
  pickupDate!: string;

  @IsInt()
  @Min(1)
  days!: number;
}
