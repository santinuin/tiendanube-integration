import axios from 'axios';

export class TiendanubeClient {
    constructor(private readonly token: string, private readonly storeId: string) {}

    async getProducts() {
        const response = await axios.get(`https://${this.storeId}.tiendanube.com/v1/products`, {
            headers: {
                Authentication: `bearer ${this.token}`,
            },
        });
        return response.data;
    }
}
