import { Table, Column, Model, DataType } from 'sequelize-typescript';

interface ProductAttrs {
  title: string;
  description?: string;
  price: number;
}

@Table({ tableName: 'products', timestamps: true })
export class Product extends Model<Product, ProductAttrs> {
  @Column({ type: DataType.STRING, allowNull: false })
  title: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  description: string;

  @Column({ type: DataType.FLOAT, allowNull: false })
  price: number;
}
