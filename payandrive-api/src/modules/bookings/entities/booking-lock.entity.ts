import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'booking_locks' })
export class BookingLock {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  vehicleId!: string;

  @Column({ type: 'timestamptz' })
  expiresAt!: Date;
}
