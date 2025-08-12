import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from 'src/entity/customer.entity';
import { CreateCustomerDto } from './dto/customer.dto';
import { UpdateCustomerDto } from './dto/updateCustomer.dto';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}

  async findAll(): Promise<Customer[]> {
    return this.customerRepository.find({ relations: ['user'] }); // Eager load mối quan hệ với User
  }

  async findOne(id: number): Promise<Customer> {
    const customer = await this.customerRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!customer) {
      throw new NotFoundException(`Không tìm thấy khách hàng với ID ${id}`);
    }
    return customer;
  }

  async findOneByUser(userId: number): Promise<Customer | null> {
    return this.customerRepository.findOne({
      where: { user: { id: userId } },
      relations: ['user'],
    });
  }

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const customer = this.customerRepository.create(createCustomerDto);
    return this.customerRepository.save(customer);
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto): Promise<Customer> {
    const customer = await this.findOne(id); // Sử dụng findOne để đảm bảo customer tồn tại
    this.customerRepository.merge(customer, updateCustomerDto);
    return this.customerRepository.save(customer);
  }

  async remove(id: number): Promise<void> {
    const result = await this.customerRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Không tìm thấy khách hàng với ID ${id}`);
    }
  }
}