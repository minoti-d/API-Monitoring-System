import { IsBoolean, IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { Tenants } from '../db/entity/tenant.entity';
import { ApiProperty, OmitType } from '@nestjs/swagger';


export class RegsiterDto {

    @ApiProperty({
        example: 'abc@mailnesia.com'
    })
    @IsEmail()
    email!: string;
  
    @ApiProperty({
        example: 'abc'
    })
    @IsNotEmpty()
    // @MinLength(6)
    password!: string;
  
    @ApiProperty({
        example: 'BlackRock'
    })
    @IsNotEmpty()
    name!: string;

    @ApiProperty({
        example: 'keys'
    }
    )
    @IsString()
    api_key!: string;

    @IsNotEmpty()
    client_secret!: string;

    @IsNotEmpty()
    client_id!: string;
}


export class RegisterReqDto extends OmitType(RegsiterDto, ['client_id', 'client_secret']){

}

export class RegisterResDto {
    
    @ApiProperty({
        example: true
    })
    @IsBoolean()
    success!: boolean;

    @ApiProperty({
        example: {
            id: 1,
            name: 'BlackRock',
            email: 'abc@mailnesia.com',
            api_key: 'keys'   
        }
    })
    tenant: Partial<Tenants> | undefined


}
