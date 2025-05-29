import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OAuthController } from './auth/oauth.controller';
import { OAuthService } from './auth/oauth.service';
import { WebhooksController } from './webhooks/webhooks.controller';
import { WebhooksService } from './webhooks/webhooks.service';
import { TiendanubeService } from './tiendanube/tiendanube.service';
import { TiendanubeClient } from './tiendanube/tiendanube.client';
import { WebhookRegistrationService } from './webhooks/webhook-registration.service';
import appConfig from './config/app.config';
import webhookConfig from './config/webhook.config';
import {TokenStorageService} from "./auth/token-storage.service";

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [appConfig, webhookConfig]
        }),
    ],
    controllers: [OAuthController, WebhooksController],
    providers: [OAuthService, WebhooksService, TiendanubeService, TiendanubeClient, WebhookRegistrationService, TokenStorageService],
})
export class AppModule {}
