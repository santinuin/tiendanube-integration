import { Controller, Get, Query, Res } from '@nestjs/common';
import { OAuthService } from './oauth.service';
import { Response } from 'express';

@Controller('auth')
export class OAuthController {
    constructor(private readonly oauthService: OAuthService) {}

    @Get('callback')
    async callback(@Query('code') code: string, @Query('state') state: string, @Res() res: Response) {
        const token = await this.oauthService.exchangeCodeForToken(code);
        return res.json(token);
    }
}
