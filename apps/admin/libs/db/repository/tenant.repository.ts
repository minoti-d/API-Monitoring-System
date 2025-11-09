import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenants } from '../entity/tenant.entity';

@Injectable()
export class TenantRepository {
  constructor(
    @InjectRepository(Tenants)
    private readonly repository: Repository<Tenants>,
  ) {}

  async insertTenantData(data: Partial<Tenants>) {
    try {
      const tenant = this.repository.create(data);
      const savedTenant = await this.repository.save(tenant);
      return { success: true, tenant: savedTenant };
    } catch (error) {
      console.error('❌ Error inserting tenant:', error);
      return { success: false, error };
    }
  }

  async getAllTenants() {
    try {
      return await this.repository.find();
    } catch (error) {
      console.error('❌ Error fetching tenants:', error);
      throw error;
    }
  }

  async finTenantByTenantId(tenantId: string) {
    return await this.repository.findOne({
      where: {
        tenant_id: tenantId
      }
    })
  }

  async findByEmail(email: string) {
  return this.repository.findOne({
    where: { email_id: email },
  });
}

}
