import { Table, Column, Model, DataType } from 'sequelize-typescript';


interface AuthCreationAttrs {
  username: string
  email: string
  password: string
}

@Table({ tableName: 'auth', timestamps: true })
export class Auth extends Model<Auth, AuthCreationAttrs> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  username: string

  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  email: string

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password: string
}