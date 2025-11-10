import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantEndpointMapping } from '../entity/tenant-endpoint-mapping.entity';
import { MethodEnum } from '../../dtos/tenant.dto';

@Injectable()
export class TenantEndpointRepository {
  constructor(
    @InjectRepository(TenantEndpointMapping)
    private readonly repository: Repository<TenantEndpointMapping>,
  ) {}

  async insertEndpoint(data: Partial<TenantEndpointMapping>) {
    try {
      const newEndpoint = this.repository.create(data);
      const savedEndpoint = await this.repository.save(newEndpoint);
      return { success: true, endpoint: savedEndpoint };
    } catch (error) {
      console.error('❌ Error inserting tenant endpoint mapping:', error);
      return { success: false, error };
    }
  }

  async getEndpointsByTenant(tenant_id: string) {
    return this.repository.find({
      where: { tenant_id, is_active: true },
      order: { created_at: 'DESC' },
    });
  }

  async getEndpointByTenantIdEndpointMethod(tenantId: string, endpoint: string, method: MethodEnum) {
    return this.repository.findOne({
        where: {
            tenant_id: tenantId,
            is_active: true,
            endpoint,
            method
        }
    });
  }

  async deactivateEndpoint(tenant_endpoint_id: string) {
    return this.repository.update(tenant_endpoint_id, { is_active: false });
  }
}
