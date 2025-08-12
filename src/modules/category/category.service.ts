import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from 'src/entity/category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoryService {
    constructor(
        @InjectRepository(Category)
        private categorysRepository: Repository<Category>,
      ) {}
    
      findAll(): Promise<Category[]> {
        return this.categorysRepository.find();
      }
}
