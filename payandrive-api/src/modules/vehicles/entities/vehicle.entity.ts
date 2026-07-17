import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { VehicleAvailability } from './vehicle-availability.entity';
import { VehicleImage } from './vehicle-image.entity';

@Entity({ name: 'vehicles' })
export class Vehicle {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  name!: string;

  @Column({ length: 80 })
  brand!: string;

  @Column({ length: 80 })
  model!: string;

  @Column({ type: 'int' })
  year!: number;

  @Column({ type: 'numeric', precision: 12, scale: 2 })
  dailyRate!: number;

  @Column({ length: 40, default: 'active' })
  status!: string;

  @Column({ length: 80 })
  category!: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
  city!: string | null;

  @OneToMany(() => VehicleImage, (image) => image.vehicle)
  images!: VehicleImage[];

  @OneToMany(() => VehicleAvailability, (availability) => availability.vehicle)
  availability!: VehicleAvailability[];
}
