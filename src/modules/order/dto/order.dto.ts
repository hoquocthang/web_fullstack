import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateOrderDto {
  @IsNumber()
  uid_user: number;

  @IsNumber()
  uid_product: number;

  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsString()
  @IsNotEmpty()
  address: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsNumber()
  price: number;

  @IsNumber()
  quantity: number;

  @IsString()
  size: string;

  @IsString()
  @IsOptional()
  note?: string;
}
