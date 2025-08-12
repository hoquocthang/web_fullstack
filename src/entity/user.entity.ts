import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, OneToOne, JoinColumn } from 'typeorm';
import { Order } from './order.entity';
import { Customer } from './customer.entity'; // Import Customer entity

@Entity('users') // Tên bảng khớp với database
export class User {
    @OneToMany(() => Order, (order) => order.user)
    orders: Order[];

    @OneToOne(() => Customer, (customer) => customer.user, { eager: true, onDelete: 'CASCADE' })
    customer: Customer;
    
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    username: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @Column()
    role: string;

    @Column()
    full_name: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' }) // Sử dụng UpdateDateColumn cho updatedAt
    updatedAt: Date;
}