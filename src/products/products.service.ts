import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './schema/products.schema';
import { Model } from 'mongoose';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) { }

  async create(createProductDto: CreateProductDto): Promise<Product | { message: string }> {
    const newProduct = new this.productModel(createProductDto)
    await newProduct.save()
    return { message: "Added new product" }
  }

  async findAll() {
    const product = await this.productModel.find().exec()
    return product
  }

  async findOne(id: string) {
    const product = await this.productModel.findById(id)

    if (!product) throw new NotFoundException()

    return product
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<{ message: string }> {
    const product = await this.productModel.findById(id)
    if (!product) throw new NotFoundException()
    await this.productModel.findByIdAndUpdate(id, updateProductDto, { new: true })
    return { message: "Updated" }
  }

  async remove(id: string): Promise<{ message: string }> {
    const product = await this.productModel.findById(id)
    if (!product) throw new NotFoundException()
    await this.productModel.findByIdAndDelete(id)
    return { message: "Deleted" }
  }
}
