import axios from 'axios';

export class TiendanubeClient {
    constructor(private readonly token: string, private readonly storeId: number) {}

    async getOrderById(orderId: number) {
        const response = await axios.get(`https://api.tiendanube.com/2025-03/${this.storeId}/orders/${orderId}`, {
            headers: {
                'Authentication': `bearer ${this.token}`
            }
        });
        return response.data;
    }
}
