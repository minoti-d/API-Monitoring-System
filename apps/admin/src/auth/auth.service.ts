import { Injectable } from '@nestjs/common';
import { LoginDto } from '../../libs/dtos';

@Injectable()
export class AuthService {

    async login(body: LoginDto) {
        
    }

}
