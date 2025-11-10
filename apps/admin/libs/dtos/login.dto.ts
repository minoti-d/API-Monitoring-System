import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginDto {
  
  @ApiProperty({
    example: 'abc@mailnesia.com'
  })
  @IsEmail()
  email!: string;

  @ApiProperty({
    example: '12345'
  })
  @IsNotEmpty()
  password!: string;
}
