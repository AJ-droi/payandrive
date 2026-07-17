import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'customers' })
export class Customer {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 120 })
  name!: string;

  @Column({ length: 160, unique: true })
  email!: string;

  @Column({ length: 24, unique: true })
  phone!: string;

  @Column({ type: 'varchar', length: 80, nullable: true })
licenseNumber!: string | null;

}
