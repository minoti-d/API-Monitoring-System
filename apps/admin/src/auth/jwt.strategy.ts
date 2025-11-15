import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'defaultSecret',
    });
  }

  async validate(payload: any) {
    // debug log
    console.log("🔥 JWT Payload received:", payload);

    // We only expect: tenantId, emailId, name
    if (!payload.tenantId || !payload.emailId) {
      console.log("❌ Missing required fields in payload");
      return null; // -> Unauthorized
    }

    // Whatever we return becomes req.user
    return {
      tenantId: payload.tenantId,
      emailId: payload.emailId,
      name: payload.name,
    };
  }
}
