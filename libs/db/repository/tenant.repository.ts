// import { Repository } from "typeorm";

import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { Tenants } from "../entity/tenant.entity";

@Injectable()
export class TenantRepository extends Repository<Tenants> {

    async insertTenantData(data: Partial<Tenants>) {
        try {
            // const tenant = this.create(data);
            const tenant = await this.save(data);
            return {success: true, tenant};
        } catch (error) {
            // throw error;
            return {success: false}
        }
    }

}