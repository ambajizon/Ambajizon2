import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private configService: ConfigService,
        private prisma: PrismaService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET') || 'secret',
        });
    }

    async validate(payload: any) {
        // Payload contains sub (userId), shopId, role
        // We could check if user still exists or is active here
        // For now, return the payload as the user context
        return {
            userId: payload.sub,
            shopId: payload.shopId,
            role: payload.role,
            userType: payload.role === 'CUSTOMER' ? 'CUSTOMER' : 'USER'
        };
    }
}
