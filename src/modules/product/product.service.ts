import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { Product } from 'src/entity/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  findAll(): Promise<Product[]> {
    return this.productsRepository.find();
  }
  async searchByName(name: string): Promise<Product[]> {
    console.log('Tìm kiếm với từ khóa:', name);
    if (!name) {
      return this.findAll();
    }
    const sanitizedName = name.trim();

    // Sử dụng hàm unaccent và LOWER trong query raw để tương ứng với câu lệnh SQL
    const result = await this.productsRepository.query(
      `
        SELECT *
        FROM products
        WHERE unaccent(LOWER(name)) LIKE unaccent(LOWER('%' || $1 || '%'))
      `,
      [sanitizedName],
    );

    // Vì query trả về một mảng các object thuần túy, không phải là entity Product.
    // nên cần map kết quả về entity Product nếu cần sử dụng các phương thức của entity.
    const products: Product[] = result.map((row) => {
      const product = new Product();
      Object.assign(product, row);
      return product;
    });
    return products;
  }

  async create(product: Partial<Product>): Promise<Product> {
    const newProduct = this.productsRepository.create(product);
    return this.productsRepository.save(newProduct);
  }

  // async update(id: number, product: Partial<Product>): Promise<Product> {
  //   await this.productsRepository.update(id, product);
  //   return this.findOne(id);
  // }

  async remove(id: number): Promise<void> {
    await this.productsRepository.delete(id);
  }
  
  async findByCategory(category: string): Promise<Product[]> {
    return this.productsRepository.find({ where: { category } });
  }

  async findById(id: number): Promise<Product | null> {
    return this.productsRepository.findOne({ where: { id } });
  }
}