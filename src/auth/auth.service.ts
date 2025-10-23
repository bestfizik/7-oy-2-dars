import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Auth } from './auth.model';

@Injectable()
export class AuthService {
    constructor(
        @InjectModel(Auth)
        private readonly authModel: typeof Auth
    ) { }
    async createUser(username: string, email: string, password: string) {
        return this.authModel.create({ username, email, password })
    }
    async findAll() {
        return this.authModel.findAll()
    }
    async findOneById(id: number) {
        return this.authModel.findOne({ where: { id } })
    }
    async updateUser(id: number, data: Partial<Auth>) {
        const user = await this.authModel.findByPk(id)
        if (!user) return null
        return user.update(data)
    }


    async deleteUser(id: number) {
        const user = await this.authModel.findByPk(id)
        if (!user) return null
        await user.destroy()
        return { message: 'User deleted' }
    }
}
