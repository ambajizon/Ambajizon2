import { Controller, Post, Body } from '@nestjs/common';
import { ShopsService } from './shops.service';
import { CreateShopDto } from './dto/create-shop.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Platform')
@Controller('platform')
export class ShopsController {
    constructor(private readonly shopsService: ShopsService) { }

    @Post('create-shop')
    @ApiOperation({ summary: 'Create a new shop and owner' })
    async createShop(@Body() dto: CreateShopDto) {
        return this.shopsService.createShop(dto);
    }
}
