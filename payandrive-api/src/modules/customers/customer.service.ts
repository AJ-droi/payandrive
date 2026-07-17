import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { Customer } from './entities/customer.entity';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>,
  ) {}

  create(dto: CreateCustomerDto) {
    return this.customerRepo.save(this.customerRepo.create(dto));
  }

  getById(id: string) {
    return this.customerRepo.findOneBy({ id });
  }
}
