import { Controller, Get } from '@nestjs/common';
import { Category } from 'src/entity/category.entity';
import { CategoryService } from './category.service';

@Controller('category')
export class CategoryController {
    constructor(private readonly categorysService: CategoryService) {}
    
      @Get()
      findAll(): Promise<Category[]> {
        return this.categorysService.findAll();
      }
}
