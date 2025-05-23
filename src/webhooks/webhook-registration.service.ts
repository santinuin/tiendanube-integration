import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class WebhookRegistrationService {
    private readonly logger = new Logger(WebhookRegistrationService.name);

    constructor(private configService: ConfigService) {}

    async registerWebhook(accessToken: string, storeId: string, event: string, url: string) {
        this.logger.log(`Intentando registrar webhook:`);
        this.logger.log(`- Evento: ${event}`);
        this.logger.log(`- URL: ${url}`);
        this.logger.log(`- ID de tienda: ${storeId}`);
        this.logger.log(`- Token (primeros 10 caracteres): ${accessToken.substring(0, 10)}...`);

        try {
            const response = await axios.post(
                `https://api.tiendanube.com/v1/${storeId}/webhooks`,
                {
                    event,
                    url
                },
                {
                    headers: {
                        'Authentication': `bearer ${accessToken}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            this.logger.log(`Webhook registrado exitosamente con ID: ${response.data.id}`);
            return response.data;
        } catch (error) {
            this.logger.error(`Error al registrar webhook: ${error.message}`);
            if (error.response) {
                this.logger.error(`Estado HTTP: ${error.response.status}`);
                this.logger.error(`Respuesta del servidor: ${JSON.stringify(error.response.data)}`);
            }
            throw error;
        }
    }

    async getWebhooks(accessToken: string, storeId: string) {
        this.logger.log(`Obteniendo webhooks para tienda ${storeId}`);
        try {
            const response = await axios.get(
                `https://api.tiendanube.com/v1/${storeId}/webhooks`,
                {
                    headers: {
                        'Authentication': `bearer ${accessToken}`
                    }
                }
            );

            this.logger.log(`Se encontraron ${response.data.length} webhooks`);
            return response.data;
        } catch (error) {
            this.logger.error(`Error al obtener webhooks: ${error.message}`);
            throw error;
        }
    }

    async deleteWebhook(accessToken: string, storeId: string, webhookId: number) {
        this.logger.log(`Eliminando webhook ${webhookId} de tienda ${storeId}`);
        try {
            const response = await axios.delete(
                `https://api.tiendanube.com/v1/${storeId}/webhooks/${webhookId}`,
                {
                    headers: {
                        // También corregido aquí
                        'Authentication': `bearer ${accessToken}`
                    }
                }
            );

            this.logger.log(`Webhook eliminado correctamente`);
            return response.data;
        } catch (error) {
            this.logger.error(`Error al eliminar webhook: ${error.message}`);
            throw error;
        }
    }
}
