import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class WebhooksService {
    private readonly logger = new Logger(WebhooksService.name);

    constructor(private configService: ConfigService) {}

    handleStoreRedact(payload: any) {
        this.logger.log(`Recibido webhook store/redact: ${JSON.stringify(payload)}`);
        const storeId = payload.store_id;

        // Implementar lógica para eliminar datos de la tienda
        this.logger.log(`Eliminando datos de la tienda ${storeId}`);

        // Responder con 200 OK para confirmar que se recibió y procesó el webhook
        return { status: 'ok' };
    }

    handleCustomersRedact(payload: any) {
        this.logger.log(`Recibido webhook customers/redact: ${JSON.stringify(payload)}`);
        const { store_id, customer, orders_to_redact } = payload;

        // Implementar lógica para eliminar datos del cliente
        this.logger.log(`Eliminando datos del cliente ${customer.id} de la tienda ${store_id}`);
        this.logger.log(`Órdenes a redactar: ${orders_to_redact.join(', ')}`);

        return { status: 'ok' };
    }

    handleCustomersDataRequest(payload: any) {
        this.logger.log(`Recibido webhook customers/data_request: ${JSON.stringify(payload)}`);
        const { store_id, customer, orders_requested, data_request } = payload;

        // Implementar lógica para recopilar y enviar datos del cliente
        this.logger.log(`Solicitud de datos del cliente ${customer.id} de la tienda ${store_id}`);
        this.logger.log(`ID de solicitud: ${data_request.id}`);

        // Aquí deberías implementar la lógica para recopilar los datos
        // y enviarlos al comerciante directamente

        return { status: 'ok' };
    }

    handleGenericWebhook(payload: any) {
        this.logger.log(`Recibido webhook genérico: ${JSON.stringify(payload)}`);
        const { store_id, event, id } = payload;

        // Implementar lógica según el tipo de evento
        switch (event) {
            case 'product/created':
                return this.handleProductCreated(id, store_id);
            case 'order/paid':
                return this.handleOrderPaid(id, store_id);
            // Añadir más casos según sea necesario
            default:
                this.logger.log(`Evento no manejado: ${event}`);
                return { status: 'ok' };
        }
    }

    private handleProductCreated(productId: number, storeId: number) {
        this.logger.log(`Nuevo producto creado: ${productId} en tienda ${storeId}`);
        return { status: 'ok' };
    }

    private handleOrderPaid(orderId: number, storeId: number) {
        this.logger.log(`Orden pagada: ${orderId} en tienda ${storeId}`);
        return { status: 'ok' };
    }
}
