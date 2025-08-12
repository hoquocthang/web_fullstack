import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Order } from './order.entity';

@Entity('products') // Tên bảng khớp với database
export class Product {
  @OneToMany(() => Order, (order) => order.product)
  orders: Order[];
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  price: string;

  @Column()
  image: string;

  @Column()
  category: string;

  @Column()
  stock: number;

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}