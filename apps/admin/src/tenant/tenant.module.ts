import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenants } from '../../libs/db/entity/tenant.entity';
import { TenantRepository } from '../../libs/db/repository/tenant.repository';
import { TenantService } from './tenant.service';
import { TenantController } from './tenant.controller';
import { TenantEndpointRepository } from '../../libs/db/repository/tenant-endpoint-mapping.repository';
import { TenantEndpointMapping } from '../../libs/db/entity/tenant-endpoint-mapping.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Tenants, TenantEndpointMapping]), forwardRef(() => AuthModule)], // 👈 Required for InjectRepository(Tenants)
  providers: [TenantService, TenantRepository, TenantEndpointRepository],
  controllers: [TenantController],
  exports: [TenantRepository, TenantEndpointRepository], // 👈 Optional — export if used in other modules
})
export class TenantModule {}
