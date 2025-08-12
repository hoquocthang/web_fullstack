import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToOne,
    JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Entity('customers')
export class Customer { 
    @PrimaryGeneratedColumn()
    id: number;

    @OneToOne(() => User, (user) => user.customer)
    @JoinColumn({ name: 'user_id' })
    user: User; 

    @Column()
    full_name: string;

    @Column()
    email: string;

    @Column()
    address: string;

    @Column()
    phone_number: string;

    @Column()
    gender: string;

    @Column({ nullable: true })
    status: boolean;

    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: Date;
}