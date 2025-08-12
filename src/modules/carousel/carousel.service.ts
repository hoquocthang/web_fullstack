import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Carousel } from 'src/entity/carousel.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CarouselService {
    constructor(
        @InjectRepository(Carousel)
        private carouselsRepository: Repository<Carousel>,
      ) {}
    
      findAll(): Promise<Carousel[]> {
        return this.carouselsRepository.find();
      }
}
