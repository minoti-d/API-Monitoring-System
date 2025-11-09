import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tenants } from '../../libs/db/entity/tenant.entity';
import { TenantRepository } from '../../libs/db/repository/tenant.repository';
import { TenantService } from './tenant.service';
import { TenantController } from './tenant.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Tenants])], // 👈 Required for InjectRepository(Tenants)
  providers: [TenantService, TenantRepository],
  controllers: [TenantController],
  exports: [TenantRepository], // 👈 Optional — export if used in other modules
})
export class TenantModule {}
