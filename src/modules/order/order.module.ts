import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from 'src/entity/order.entity';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { User } from 'src/entity/user.entity';
import { Product } from 'src/entity/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, User, Product])],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}
