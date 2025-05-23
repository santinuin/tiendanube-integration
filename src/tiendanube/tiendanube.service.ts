import { Injectable } from '@nestjs/common';
import { TiendanubeClient } from './tiendanube.client';

@Injectable()
export class TiendanubeService {
    async listProducts(token: string, storeId: string) {
        const client = new TiendanubeClient(token, storeId);
        return await client.getProducts();
    }

}
