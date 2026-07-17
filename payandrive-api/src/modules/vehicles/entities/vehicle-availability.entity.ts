import { Column, Entity, ManyToOne, PrimaryColumn } from 'typeorm';
import { Vehicle } from './vehicle.entity';

@Entity({ name: 'vehicle_availability' })
export class VehicleAvailability {
  @PrimaryColumn('uuid')
  vehicleId!: string;

  @PrimaryColumn({ type: 'date' })
  date!: string;

  @Column({ type: 'boolean', default: true })
  available!: boolean;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.availability, { onDelete: 'CASCADE' })
  vehicle!: Vehicle;
}
