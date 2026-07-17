import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'payments' })
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('uuid')
  bookingId!: string;

  @Column({ length: 40 })
  provider!: string;

  @Column({ length: 120, unique: true })
  reference!: string;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  amount!: number;

  @Column({ length: 30, default: 'pending' })
  status!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
