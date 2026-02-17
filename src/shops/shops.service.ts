import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateShopDto } from './dto/create-shop.dto';

@Injectable()
export class ShopsService {
    constructor(private prisma: PrismaService) { }

    async createShop(dto: CreateShopDto) {
        const existingShop = await this.prisma.shop.findUnique({
            where: { subdomain: dto.subdomain },
        });

        if (existingShop) {
            throw new ConflictException('Subdomain already taken');
        }

        // Transactional creation
        return this.prisma.$transaction(async (tx) => {
            const shop = await tx.shop.create({
                data: {
                    name: dto.shopName,
                    subdomain: dto.subdomain,
                    phone: dto.ownerPhone,
                },
            });

            const user = await tx.user.create({
                data: {
                    name: dto.ownerName,
                    phone: dto.ownerPhone,
                    shop_id: shop.id,
                    role: 'OWNER',
                },
            });

            return { shop, user };
        });
    }
}
