import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { RegisterReqDto } from '../../libs/dtos/regsiter.dto';
import * as bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { TenantRepository } from '../../libs/db/repository/tenant.repository';
import { DeleteEndpoint, PostApiEndpoints } from '../../libs/dtos/tenant.dto';
import { TenantEndpointMapping } from '../../libs/db/entity/tenant-endpoint-mapping.entity';
import { TenantEndpointRepository } from '../../libs/db/repository/tenant-endpoint-mapping.repository';

@Injectable()
export class TenantService {
  constructor(private tenantRepository: TenantRepository,
    private tenantEnpointRepository: TenantEndpointRepository 
  ) {}

  async register(body: RegisterReqDto) {
    try {
      const hashed_password = await bcrypt.hash(body.password, 10);
      const client_id = uuid();
      const client_secret = uuid();

      const tenant = {
        name: body.name,
        api_key: body.api_key,
        email_id: body.email,
        password_hash: hashed_password,
        client_id,
        client_secret,
      };

      console.log('tenanttttt: ', tenant);

      const result = await this.tenantRepository.insertTenantData(tenant);
      return result;
    } catch (error) {
      console.error('❌ Error inserting tenant data:', error);

      throw new HttpException(
        'Failed to register tenant. Please try again later.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getAllTenants() {
    try {
      const tenants = await this.tenantRepository.getAllTenants();
      return { success: true, tenants };
    } catch (error) {
      console.error('❌ Error fetching tenants:', error);
      throw new HttpException(
        'Failed to fetch tenants.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
  
  async persistAPIEndpoint(body: PostApiEndpoints, tenantId: string) {
    try {
      const tenant = await this.tenantRepository.finTenantByTenantId(tenantId);

      if (!tenant) {
        throw new HttpException('tenant not found', HttpStatus.NOT_FOUND);
      }

      const endpointBody = {
        tenant_id: tenant.tenant_id,
        endpoint: body.endpoint,
        method: body.method,
        name: body.name,
        description: body.description,
        is_active: true
      }

      const result = this.tenantEnpointRepository.insertEndpoint(endpointBody)
      return {success: true, endpoint: result}
    } catch (error) {
      throw new HttpException('Failed to persist API Endpoint', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }

  async deleteEndpoint(body: DeleteEndpoint, tenantId: string) {
    try {
      const tenant = this.tenantRepository.finTenantByTenantId(tenantId);

      if (!tenant) {
        throw new HttpException('Tenant does not exist', HttpStatus.NOT_FOUND);
      }

      const tenantEndpointId = await this.tenantEnpointRepository.getEndpointByTenantIdEndpointMethod(tenantId, body.endpoint, body.method);

      if (!tenantEndpointId) {
        throw new HttpException('Endpoint does not exists', HttpStatus.NOT_FOUND)
      }

      this.tenantEnpointRepository.deactivateEndpoint(tenantEndpointId.tenant_endpoint_id);
    } catch (error) {

    }
  }
}
