import { BookingStatus } from '../../../common/enums/booking-status.enum';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'bookings' })
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  customerId!: string;

  @Column('uuid')
  vehicleId!: string;

  @Column({ type: 'date' })
  pickupDate!: string;

  @Column({ type: 'date' })
  returnDate!: string;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.DRAFT })
  status!: BookingStatus;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  amount!: number;

  @CreateDateColumn()
  createdAt!: Date;
}
