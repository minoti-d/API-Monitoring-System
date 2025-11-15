import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from '../../libs/dtos';
import { JwtService } from '@nestjs/jwt';
import { TenantRepository } from '../../libs/db/repository/tenant.repository';
import * as bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    private readonly tenantRepository: TenantRepository,
    private readonly jwtService: JwtService,
  ) {}

  async validateTenant(email: string) {
    return this.tenantRepository.findByEmail(email);
  }

  async login(body: LoginDto) {
    const tenant = await this.validateTenant(body.email);

    if (!tenant) {
      throw new HttpException(
        'Email does not match any tenant',
        HttpStatus.NOT_FOUND,
      );
    }

    const isPasswordValid = await bcrypt.compare(
      body.password,
      tenant.password_hash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid Credentials');
    }

    const payload = {
      tenantId: tenant.tenant_id,
      emailId: tenant.email_id,
      name: tenant.name,
    };

    return {
      success: true,
      accessToken: this.jwtService.sign(payload),
      tenant: {
        tenantId: tenant.tenant_id,
        name: tenant.name,
        email: tenant.email_id,
      },
    };
  }
}
