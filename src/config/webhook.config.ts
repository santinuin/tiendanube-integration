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
        },
        {
            event: 'order/created',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/updated',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/packed',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/fulfilled',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/cancelled',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/custom_fields_updated',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/edited',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/pending',
            endpoint: '/webhooks/webhook'
        },
        {
            event: 'order/voided',
            endpoint: '/webhooks/webhook'
        }
    ]
});
