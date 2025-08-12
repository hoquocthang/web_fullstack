import { Controller, Get, Query } from '@nestjs/common';
import { RegisterService } from './register.service';
import { Register } from 'src/entity/register.entity';

@Controller('registers')
export class RegisterController {
  constructor(private readonly registerService: RegisterService) {}

  @Get()
  async findAll(): Promise<Register[]> {
    return this.registerService.findAll();
  }

  @Get('search')
  async findByEmail(@Query('email') email: string): Promise<Register | null> {
    return this.registerService.findByEmail(email);
  }
}