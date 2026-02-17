import { Body, Controller, Post, UseGuards, Request, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from './jwt-auth.guard';
import { CurrentUser } from './current-user.decorator';
import { ShopOwnerGuard } from './roles.guard';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('request-otp')
    @ApiOperation({ summary: 'Request OTP for login' })
    @ApiBody({ schema: { type: 'object', properties: { phone: { type: 'string' } } } })
    async requestOtp(@Body('phone') phone: string) {
        return this.authService.requestOtp(phone);
    }

    @Post('verify-otp')
    @ApiOperation({ summary: 'Verify OTP and get tokens' })
    @ApiBody({ schema: { type: 'object', properties: { phone: { type: 'string' }, otp: { type: 'string' } } } })
    async verifyOtp(@Body('phone') phone: string, @Body('otp') otp: string) {
        return this.authService.verifyOtp(phone, otp);
    }

    @Post('refresh')
    @ApiOperation({ summary: 'Refresh access token' })
    @ApiBody({ schema: { type: 'object', properties: { refreshToken: { type: 'string' } } } })
    async refresh(@Body('refreshToken') refreshToken: string) {
        return this.authService.refreshTokens(refreshToken);
    }

    @Get('me')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get current user profile' })
    async getProfile(@CurrentUser() user: any) {
        return user;
    }
}
