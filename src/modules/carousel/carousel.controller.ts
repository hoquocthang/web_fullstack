import { Controller, Get } from '@nestjs/common';
import { CarouselService } from './carousel.service';
import { Carousel } from 'src/entity/carousel.entity';

@Controller('carousel')
export class CarouselController {
    constructor(private readonly carouselsService: CarouselService) {}
    
      @Get()
      findAll(): Promise<Carousel[]> {
        return this.carouselsService.findAll();
      }
}
