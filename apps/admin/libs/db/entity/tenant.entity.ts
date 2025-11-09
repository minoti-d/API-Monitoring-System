import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({name: 'tenants'})
export class Tenants {
    @PrimaryGeneratedColumn('uuid')
    tenant_id!: string;

    @Column()
    name!: string;

    @Column()
    email_id!: string;

    @Column()
    password_hash!: string;

    @Column()
    api_key!: string;

    @Column()
    client_id!: string;

    @Column()
    client_secret!: string;
}
