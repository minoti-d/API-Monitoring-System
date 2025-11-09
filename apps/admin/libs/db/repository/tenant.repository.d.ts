import { Repository } from "typeorm";
import { Tenants } from "../entity/tenant.entity";
export declare class TenantRepository extends Repository<Tenants> {
    insertTenantData(data: Partial<Tenants>): Promise<{
        success: boolean;
        tenant: Partial<Tenants> & Tenants;
    } | {
        success: boolean;
        tenant?: undefined;
    }>;
}
