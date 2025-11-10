import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString, MaxLength } from "class-validator";

export enum MethodEnum {
  POST = 'POST',
  GET = 'GET',
  PUT = 'PUT',
  DELETE = 'DELETE',
}
export class PostApiEndpoints {
    @ApiProperty({
        example: 'abc.com'
    })
    @IsString()
    endpoint!: string;

    @ApiProperty({
        example: 'GET',
        enum: MethodEnum,

    })
     @IsEnum(MethodEnum, { message: 'method must be one of GET, POST, PUT, DELETE' })
     method!: MethodEnum

     @ApiProperty({
        example: 'Get ABC'
     })
     @IsString()
     @MaxLength(30)
     name!: string;

     @ApiProperty({
        example: 'This is an api to get XYZ'
     })
     @IsString()
     @MaxLength(200)
     description!: string;
}

export class DeleteEndpoint {
    @ApiProperty({
        example: 'abc.com'
    })
    @IsString()
    endpoint!: string

    @ApiProperty({
        example: 'GET',
        enum: MethodEnum
    })
    @IsEnum(MethodEnum, { message: 'method must be one of GET, POST, PUT, DELETE' })
    method!: MethodEnum
}