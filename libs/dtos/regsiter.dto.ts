import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegsiterDto {
    @IsEmail()
    email!: string;
  
    @IsNotEmpty()
    // @MinLength(6)
    password!: string;
  
    @IsNotEmpty()
    name!: string;

    @IsString()
    api_key!: string;

    @IsNotEmpty()
    client_secret!: string;

    @IsNotEmpty()
    client_id!: string;
}
