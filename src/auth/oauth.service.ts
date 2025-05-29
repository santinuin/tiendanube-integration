import { Injectable } from '@nestjs/common';
    import { ConfigService } from '@nestjs/config';
    import axios from 'axios';
    import * as querystring from 'querystring';
    import { WebhookRegistrationService } from '../webhooks/webhook-registration.service';
import {TokenStorageService} from "./token-storage.service";

    @Injectable()
    export class OAuthService {
        constructor(
            private configService: ConfigService,
            private webhookRegistrationService: WebhookRegistrationService,
            private tokenStorageService: TokenStorageService
        ) {}

        async exchangeCodeForToken(code: string) {
            const clientId = this.configService.get<string>('clientId');
            const clientSecret = this.configService.get<string>('clientSecret');

            const data = querystring.stringify({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type: 'authorization_code',
                code: code,
            });

            const response = await axios.post('https://www.tiendanube.com/apps/authorize/token', data, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });

            // Guardar el token en el servicio de almacenamiento
            this.tokenStorageService.setToken(
                response.data.user_id.toString(),
                response.data.access_token
            );

            // Después de obtener el token, registrar los webhooks necesarios
            await this.registerRequiredWebhooks(response.data.access_token, response.data.user_id);

            return response.data;
        }

        private async registerRequiredWebhooks(accessToken: string, storeId: string) {
            const baseUrl = this.configService.get<string>('apiBaseUrl');
            const webhooks = this.configService.get<any[]>('optionalWebhooks');

            if (!webhooks || !Array.isArray(webhooks)) {
                console.log('No se encontraron webhooks requeridos para registrar');
                return;
            }

            for (const webhook of webhooks) {
                await this.webhookRegistrationService.registerWebhook(
                    accessToken,
                    storeId,
                    webhook.event,
                    `${baseUrl}${webhook.endpoint}`
                );
            }
        }
    }
