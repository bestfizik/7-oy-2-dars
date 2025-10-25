import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './product.model';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product) private productModel: typeof Product) {}

  create(dto: any) {
    return this.productModel.create(dto);
  }

  findAll() {
    return this.productModel.findAll();
  }

  async findOne(id: number) {
    const p = await this.productModel.findByPk(id);
    if (!p) throw new NotFoundException('Product topilmadi');
    return p;
  }

  async update(id: number, dto: any) {
    const p = await this.findOne(id);
    return p.update(dto);
  }

  async remove(id: number) {
    const p = await this.findOne(id);
    await p.destroy();
    return { message: 'Product o‘chirildi' };
  }
}
