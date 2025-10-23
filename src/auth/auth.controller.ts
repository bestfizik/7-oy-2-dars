import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  
  @Get()
  findAll() {
    return this.authService.findAll()
  }
  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOneById(+id)
  }
  @Post()
  create(@Body() body: { username: string; email: string; password: string }) {
    return this.authService.createUser(body.username, body.email, body.password)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.authService.updateUser(+id, body)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.deleteUser(+id)
  }
}
