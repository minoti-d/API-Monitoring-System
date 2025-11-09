import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { Tenants } from './tenant.entity';
// import { MethodEnum } from '../../dtos/method.enum';
import { MethodEnum } from '../../dtos/tenant.dto';

@Entity('tenant_endpoint_mapping')
@Unique(['tenant_id', 'endpoint', 'method'])
export class TenantEndpointMapping {
  @PrimaryGeneratedColumn('uuid')
  tenant_endpoint_id!: string;

  @Column()
  tenant_id!: string;

  @ManyToOne(() => Tenants, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'tenant_id' })
  tenant!: Tenants;

  @Column()
  endpoint!: string;

  @Column({
    type: 'enum',
    enum: MethodEnum,
  })
  method!: MethodEnum;

  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ default: true })
  is_active!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at!: Date;
}
