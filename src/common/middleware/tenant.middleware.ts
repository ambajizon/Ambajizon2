import { Injectable, NestMiddleware, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../../prisma/prisma.service';

// Extend Express Request to include shop
declare global {
    namespace Express {
        interface Request {
            shop?: any; // Replace 'any' with 'Shop' type when available
        }
    }
}

@Injectable()
export class TenantMiddleware implements NestMiddleware {
    constructor(private prisma: PrismaService) { }

    async use(req: Request, res: Response, next: NextFunction) {
        const host = req.headers.host;
        if (!host) {
            return next();
        }

        // Extract subdomain: shopname.ambajizon.in -> shopname
        // For localhost: shopname.localhost:3000 -> shopname

        // Simplistic extraction: assume structure is [subdomain].[domain].[tld] or [subdomain].localhost
        // Adjust based on actual domain structure. 
        // For local dev: shop1.localhost
        const parts = host.split('.');

        // If accessing root domain (e.g. ambajizon.in or localhost:3000), skip tenant check
        // Assuming root domain has 2 parts 'localhost:3000' or 3 parts 'ambajizon.in'
        // This logic needs to be robust. 
        // If parts.length < 3 (for production) or < 2 (for localhost), it might be the platform itself.

        if (parts.length < 2) {
            return next();
        }

        const subdomain = parts[0];

        // Skip if 'www' or 'api' or 'platform' or other reserved subdomains
        const reserved = ['www', 'api', 'platform', 'admin'];
        if (reserved.includes(subdomain)) {
            return next();
        }

        // If logic: accessing platform endpoints (e.g. /platform/*) should definitely skip this check 
        // or we handle platform separateness via routing. 
        // For now, we try to resolve shop.

        const shop = await this.prisma.shop.findUnique({
            where: { subdomain },
        });

        if (!shop) {
            // If we are on a specific subdomain and shop not found, return 404
            throw new NotFoundException('Shop not found');
        }

        if (!shop.is_active) {
            throw new UnauthorizedException('Shop is inactive');
        }

        req.shop = shop;
        next();
    }
}
