import { Body, Controller, Delete, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBody, ApiResponse } from '@nestjs/swagger';
// import { RegsiterDto } from '@libs/dtos/regsiter.dto';
// import { RegsiterDto } from '@apps/admin/libs/dtos/regsiter.dto';
import { RegisterReqDto, RegisterResDto, RegsiterDto } from '../../libs/dtos/regsiter.dto';
import { TenantService } from './tenant.service';
import { DeleteEndpoint, PostApiEndpoints } from '../../libs/dtos/tenant.dto';
import {AuthGuard} from '@nestjs/passport'
import { AuthenticatedRequest } from '../../libs/common/types/authenticated-request.type';
// import { SourceTextModule } from 'node:vm';

@Controller('tenant')
export class TenantController {

    constructor(private tenantService: TenantService) {}

    @ApiResponse({
        status: 200,
        description: 'Tenant registered successfully',
        type: RegisterResDto,
        schema: {
          example: {
            success: true,
            tenant: {
              id: 1,
              name: 'BlackRock',
              email: 'abc@mailnesia.com',
              api_key: 'keys'
            }
          }
        }
      })
      @ApiBody({
        type: RegisterReqDto,
        schema: {
          example: {
            email: 'abc@mailnesia.com',
            password: 'abc',
            name: 'BlackRock',
            api_key: 'keys'
          }
        }
      })
    @Post('/register')
    register(@Body() dto: RegisterReqDto) {    
        const data =  this.tenantService.register(dto);
        return data;
    }

    @ApiResponse({
        status: 200,
        description: 'Fetch all tenants',
      })
      @Get('/all')
      async getAllTenants() {
        return await this.tenantService.getAllTenants();
      }

    @ApiResponse({
      status: 200,
      description: 'Register API Endpoint'
    })
    @Post('register-endpoint')
    @UseGuards(AuthGuard('jwt'))
    async regitserAPIEndpoint(@Body() dto: PostApiEndpoints, @Req() req: AuthenticatedRequest) {
      try {
        return await this.tenantService.persistAPIEndpoint(dto, req.user.tenant_id);
      }
      catch(error) {
        return {success: false}
      }
    }

    @ApiResponse({
      status: 200,
      description: 'Delete Endpoint'
    })
    @Delete('delete-endpoint')
    @UseGuards(AuthGuard('jwt'))
    async deleteEndPoint(@Body() dto: DeleteEndpoint, @Req() req: AuthenticatedRequest) {
      try {
        this.tenantService.deleteEndpoint(dto, req.user.tenant_id);

        return {success: true}
      } catch(error) {
        return {success: false}
      }
    }


}
