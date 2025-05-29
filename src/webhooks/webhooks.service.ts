import {Injectable, Logger} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import {TokenStorageService} from "../auth/token-storage.service";
import {TiendanubeService} from "../tiendanube/tiendanube.service";

@Injectable()
export class WebhooksService {
    private readonly logger = new Logger(WebhooksService.name);

    constructor(private configService: ConfigService, private tiendaNubeService: TiendanubeService, private tokenStorageService: TokenStorageService) {
    }

    handleStoreRedact(payload: any) {
        this.logger.log(`Recibido webhook store/redact: ${JSON.stringify(payload)}`);
        const storeId = payload.store_id;

        // Implementar lógica para eliminar datos de la tienda
        this.logger.log(`Eliminando datos de la tienda ${storeId}`);

        // Responder con 200 OK para confirmar que se recibió y procesó el webhook
        return {status: 'ok'};
    }

    handleCustomersRedact(payload: any) {
        this.logger.log(`Recibido webhook customers/redact: ${JSON.stringify(payload)}`);
        const {store_id, customer, orders_to_redact} = payload;

        // Implementar lógica para eliminar datos del cliente
        this.logger.log(`Eliminando datos del cliente ${customer.id} de la tienda ${store_id}`);
        this.logger.log(`Órdenes a redactar: ${orders_to_redact.join(', ')}`);

        return {status: 'ok'};
    }

    handleCustomersDataRequest(payload: any) {
        this.logger.log(`Recibido webhook customers/data_request: ${JSON.stringify(payload)}`);
        const {store_id, customer, data_request} = payload;

        // Implementar lógica para recopilar y enviar datos del cliente
        this.logger.log(`Solicitud de datos del cliente ${customer.id} de la tienda ${store_id}`);
        this.logger.log(`ID de solicitud: ${data_request.id}`);

        // Aquí deberías implementar la lógica para recopilar los datos
        // y enviarlos al comerciante directamente

        return {status: 'ok'};
    }

    handleGenericWebhook(payload: any) {
        this.logger.log(`Recibido webhook genérico: ${JSON.stringify(payload)}`);
        const {store_id, event, id} = payload;

        // Implementar lógica según el tipo de evento
        switch (event) {
            case 'product/created':
                return this.handleProductCreated(id, store_id);
            case 'order/created':
            case 'order/updated':
            case 'order/paid':
            case 'order/packed':
            case 'order/fulfilled':
            case 'order/cancelled':
            case 'order/custom_fields_updated':
            case 'order/edited':
            case 'order/pending':
            case 'order/voided':
                return this.handleOrderEvent(event, id, store_id);
            default:
                this.logger.log(`Evento no manejado: ${event}`);
                return {status: 'ok'};
        }
    }

    private handleProductCreated(productId: number, storeId: number) {
        this.logger.log(`Nuevo producto creado: ${productId} en tienda ${storeId}`);
        return {status: 'ok'};
    }

    private handleOrderEvent(event: string, orderId: number, storeId: number) {
        this.logger.log(`Evento de orden: ${event} - Orden ID: ${orderId} en tienda ${storeId}`);
        const token = this.tokenStorageService.getToken(storeId);
        if (!token) {
            this.logger.error(`No se encontró token para la tienda ${storeId}`);
            return {status: 'error', message: 'Token no encontrado'};
        } else {
            this.tiendaNubeService.getOrderById(token, storeId, orderId).then(
                order => {
                    // Intentar obtener el teléfono del cliente de diferentes ubicaciones
                    const customerPhone = order.customer?.phone ||
                        order.customer?.default_address?.phone ||
                        order.shipping_address?.phone ||
                        order.contact_phone ||
                        "No se encontró teléfono";

                    this.logger.log(`Teléfono del cliente: ${customerPhone}`);
                }
            ).catch(error => {
                    this.logger.error(`Error al obtener la orden: ${error.message}`);
                }
            )
            return {status: 'ok'};
        }
    }
}
