import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateShopDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    shopName: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    subdomain: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    ownerName: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    ownerPhone: string;
}
