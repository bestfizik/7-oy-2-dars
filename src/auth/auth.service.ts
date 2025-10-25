import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Auth } from './auth.model';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { CreateAuthDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Auth)
    private authModel: typeof Auth,
    private jwtService: JwtService,
  ) {}

  // register
  async register(dto: CreateAuthDto) {
    const exists = await this.authModel.findOne({ where: { email: dto.email } });
    if (exists) throw new BadRequestException('Email allaqachon ro‘yxatdan o‘tgan');

    const hash = await bcrypt.hash(dto.password, 10);
    const user = await this.authModel.create({
      username: dto.username,
      email: dto.email,
      password: hash,
      role: dto.role ?? 'user',
    });
    // parolni qaytarmaymiz
    const { password, ...rest } = user.get({ plain: true }) as any;
    return rest;
  }

  // login
  async login(email: string, password: string) {
    const user = await this.authModel.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('User topilmadi');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Parol xato');

    const payload = { id: user.id, email: user.email, role: user.role };
    const token = this.jwtService.sign(payload);

    return { token, user: { id: user.id, username: user.username, email: user.email, role: user.role } };
  }

  // helper: get user by id
  async findById(id: number) {
    return this.authModel.findByPk(id, { attributes: { exclude: ['password'] } });
  }
}
