import { Table, Column, Model, DataType } from 'sequelize-typescript';

interface AuthAttrs {
  username: string;
  email: string;
  password: string;
  role?: string;
}

@Table({ tableName: 'auth', timestamps: true })
export class Auth extends Model<Auth, AuthAttrs> {
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  username: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  password: string;

  @Column({ type: DataType.STRING, allowNull: false, defaultValue: 'user' })
  role: string;
}
