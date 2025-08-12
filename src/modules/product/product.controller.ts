import { Controller, Get, Post, Body, Param, Put, Delete, Query } from '@nestjs/common';
import { ProductsService } from './product.service';
import { Product } from 'src/entity/product.entity';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(): Promise<Product[]> {
    return this.productsService.findAll();
  }
  @Get('search')
  searchByName(@Query('name') name: string): Promise<Product[]> {
    return this.productsService.searchByName(name);
  }
  @Get('category/:category')
  findByCategory(@Param('category') category: string): Promise<Product[]> {
    return this.productsService.findByCategory(category);
  }
  @Post()
  create(@Body() product: Partial<Product>): Promise<Product> {
    return this.productsService.create(product);
  }

  // @Put(':id')
  // update(@Param('id') id: number, @Body() product: Partial<Product>): Promise<Product> {
  //   return this.productsService.update(id, product);
  // }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.productsService.remove(id);
  }

  @Get(':id')
  findById(@Param('id') id: number): Promise<Product | null> {
    return this.productsService.findById(id);
  }
}