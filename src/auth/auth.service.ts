import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    private readonly logger = new Logger(AuthService.name);

    // In-memory OTP storage for MVP (Map<phone, otp>)
    private otps = new Map<string, string>();

    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async requestOtp(phone: string) {
        const otp = '1234'; // Fixed for demo
        this.otps.set(phone, otp);
        this.logger.log(`Generated OTP for ${phone}: ${otp}`);
        return { success: true, message: 'OTP sent' };
    }

    async verifyOtp(phone: string, otp: string) {
        const storedOtp = this.otps.get(phone);
        if (!storedOtp || storedOtp !== otp) {
            throw new UnauthorizedException('Invalid OTP');
        }
        this.otps.delete(phone);

        // Find User or Customer
        // MOCK: For now, we assume user/customer exists or we create one on fly.
        // In real app: lookup user by phone in `users` and `customers` tables.
        // Logic: 
        // 1. Try to find Shop Owner (User)
        // 2. If not found, try to find Customer
        // 3. If neither, return error or create customer if on shop domain (omitted for brevity)

        // Stub Logic: Return a dummy user payload to generate token
        const payload = { sub: 'user-uuid', phone, role: 'OWNER', shopId: 'shop-uuid' };

        return this.generateTokens(payload);
    }

    async refreshTokens(refreshToken: string) {
        // Validate refresh token (check DB session)
        // Stub: just issue new tokens
        const payload = { sub: 'user-uuid', role: 'OWNER', shopId: 'shop-uuid' };
        return this.generateTokens(payload);
    }

    private async generateTokens(payload: any) {
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, { expiresIn: '15m', secret: 'secret' }),
            this.jwtService.signAsync(payload, { expiresIn: '7d', secret: 'refresh-secret' }),
        ]);

        // Store Session in DB
        const hash = await bcrypt.hash(refreshToken, 10);
        // user_id and user_type checks needed here based on payload?
        // Let's assume payload.sub is the user_id for simplicity as per MVP plan.
        // However, our schema has user_id, refering to User? or logic.
        // For now, let's just use the ID from payload.
        // But our schema says: user User? ...

        // Creating session record:
        await this.prisma.session.create({
            data: {
                user_id: payload.sub,
                user_type: payload.role === 'CUSTOMER' ? 'CUSTOMER' : 'OWNER', // Map correctly
                refresh_token_hash: hash,
                expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
            },
        });

        return {
            accessToken,
            refreshToken,
            user: payload,
        };
    }
}
