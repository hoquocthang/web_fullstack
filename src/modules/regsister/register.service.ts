import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Register } from 'src/entity/register.entity';

@Injectable()
export class RegisterService {
  constructor(
    @InjectRepository(Register)
    private readonly registerRepository: Repository<Register>,
  ) {}

  async findAll(): Promise<Register[]> {
    return this.registerRepository.find();
  }

  async findByEmail(email: string): Promise<Register | null> {
    return this.registerRepository.findOne({ where: { email } });
  }

  async findByEmailAndOtp(email: string, otp: string): Promise<Register | null> {
    return this.registerRepository.findOne({ where: { email, otp } });
  }

  async createRegister(data: Partial<Register>): Promise<Register> {
    const newRegister = this.registerRepository.create(data);
    return this.registerRepository.save(newRegister);
  }

  async markVerified(id: number): Promise<void> {
    await this.registerRepository.update(id, { is_verified: true });
  }

  async remove(id: number): Promise<void> {
    await this.registerRepository.delete(id);
  }
}
