import { Injectable } from '@nestjs/common';
import { TiendanubeClient } from './tiendanube.client';

@Injectable()
export class TiendanubeService {
    async getOrderById(token: string, storeId: number, orderId: number) {
        const client = new TiendanubeClient(token, storeId);
        return await client.getOrderById(orderId);
    }
}
