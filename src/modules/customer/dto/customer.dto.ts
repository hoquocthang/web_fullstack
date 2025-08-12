import { IsNotEmpty, IsString, IsOptional, IsBoolean } from 'class-validator';

export class CreateCustomerDto {
  @IsNotEmpty()
  @IsString()
  full_name: string;

  @IsNotEmpty()
  @IsString()
  email: string;

  @IsNotEmpty()
  @IsString()
  address: string;

  @IsNotEmpty()
  @IsString()
  phone_number: string;

  @IsNotEmpty()
  @IsString()
  gender: string;

  @IsOptional()
  @IsString()
  size?: string;

  @IsOptional()
  @IsBoolean()
  status?: boolean;

  // uid_user sẽ được xử lý ở tầng service khi liên kết với User
}