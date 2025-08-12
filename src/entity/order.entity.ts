import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
  } from 'typeorm';
  import { User } from './user.entity';
  import { Product } from './product.entity';
  
  @Entity('orders')
  export class Order {
    @PrimaryGeneratedColumn()
    id: number;
  
    @ManyToOne(() => User, (user) => user.orders, { eager: true })
    @JoinColumn({ name: 'uid_user' })
    user: User;
  
    @ManyToOne(() => Product, (product) => product.orders, { eager: true })
    @JoinColumn({ name: 'uid_product' })
    product: Product;
  
    @Column()
    full_name: string;
  
    @Column()
    address: string;
  
    @Column()
    phone: string;
  
    @Column('decimal', { precision: 10, scale: 2 })
    price: number;
  
    @Column()
    quantity: number;
  
    @Column({ nullable: true })
    size: string;
  
    @Column({ nullable: true })
    note: string;
  
    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;
  }
  