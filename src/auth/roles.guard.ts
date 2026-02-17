import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        if (!user) {
            return false;
        }

        // Check specific requirements based on guard type or metadata
        // For now, these will be extended or used as base
        return true;
    }
}

@Injectable()
export class ShopOwnerGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        if (!user || user.role !== 'OWNER') {
            throw new ForbiddenException('Restricted to Shop Owners');
        }
        return true;
    }
}

@Injectable()
export class PlatformAdminGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        // Assuming we have a PLATFORM_ADMIN role or specific flag
        if (!user || user.role !== 'PLATFORM_ADMIN') {
            throw new ForbiddenException('Restricted to Platform Admins');
        }
        return true;
    }
}

@Injectable()
export class CustomerGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        // A customer should have userType 'CUSTOMER' (as set in JwtStrategy)
        // Or role 'CUSTOMER'
        if (!user || (user.role !== 'CUSTOMER' && user.userType !== 'CUSTOMER')) {
            // Allow fallback if needed, but for now strict
            throw new ForbiddenException('Restricted to Customers');
        }
        return true;
    }
}
