// src/config/webhook.config.ts
export default () => ({
    requiredWebhooks: [
        {
            event: 'store/redact',
            endpoint: '/webhooks/store-redact'
        },
        {
            event: 'customers/redact',
            endpoint: '/webhooks/customers-redact'
        },
        {
            event: 'customers/data_request',
            endpoint: '/webhooks/customers-data-request'
        }
    ],
    optionalWebhooks: [
        {
            event: 'product/created',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/paid',
            endpoint: '/webhooks/webhook'
        }
    ]
});
