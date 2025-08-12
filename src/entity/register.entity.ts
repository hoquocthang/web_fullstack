// src/entity/register.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('registers')
export class Register {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  full_name: string;

  @Column()
  password: string;

  @Column()
  otp: string;

  @CreateDateColumn()
  created_at: Date;

  @Column()
  expires_at: Date;

  @Column({ default: false })
  is_verified: boolean;
}
