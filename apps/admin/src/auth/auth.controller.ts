import { Body, Controller, Post } from '@nestjs/common';
// import { LoginDto } from '@libs/dtos';
// import { LoginDto } from '@libs/dtos';
import { LoginDto } from '../../libs/dtos';
// import { LoginDto } from '@apps/admin/libs/dtos';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}
