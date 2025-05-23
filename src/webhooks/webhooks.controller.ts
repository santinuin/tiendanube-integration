import { Controller, Post, Body, Headers, UnauthorizedException } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { createHmac } from 'crypto';
import { ConfigService } from '@nestjs/config';

@Controller('webhooks')
export class WebhooksController {
    constructor(
        private readonly webhooksService: WebhooksService,
        private readonly configService: ConfigService
    ) {}

    @Post('/store-redact')
    handleStoreRedact(@Body() payload: any, @Headers('x-linkedstore-hmac-sha256') hmacHeader: string) {
        this.verifyWebhook(payload, hmacHeader);
        return this.webhooksService.handleStoreRedact(payload);
    }

    @Post('/customers-redact')
    handleCustomersRedact(@Body() payload: any, @Headers('x-linkedstore-hmac-sha256') hmacHeader: string) {
        this.verifyWebhook(payload, hmacHeader);
        return this.webhooksService.handleCustomersRedact(payload);
    }

    @Post('/customers-data-request')
    handleCustomersDataRequest(@Body() payload: any, @Headers('x-linkedstore-hmac-sha256') hmacHeader: string) {
        this.verifyWebhook(payload, hmacHeader);
        return this.webhooksService.handleCustomersDataRequest(payload);
    }

    @Post('/webhook')
    handleGenericWebhook(@Body() payload: any, @Headers('x-linkedstore-hmac-sha256') hmacHeader: string) {
        //this.verifyWebhook(payload, hmacHeader);
        return this.webhooksService.handleGenericWebhook(payload);
    }

    private verifyWebhook(data: any, hmacHeader: string): void {
        const appSecret = this.configService.get<string>('appSecret');
        const calculatedHmac = createHmac('sha256', appSecret)
            .update(JSON.stringify(data))
            .digest('hex');

        if (calculatedHmac !== hmacHeader) {
            throw new UnauthorizedException('Webhook signature verification failed');
        }
    }
}
