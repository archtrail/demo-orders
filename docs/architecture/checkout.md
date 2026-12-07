# Checkout

What happens when a customer places an order.

```mermaid
sequenceDiagram
    participant Storefront
    participant Orders API
    participant Orders DB
    participant Payments
    participant Order Events
    participant Notifications
    participant Email Provider

    Storefront->>Orders API: place order
    Orders API->>Orders DB: save order (pending)
    Orders API->>Payments: charge
    Payments-->>Orders API: charged
    Orders API->>Orders DB: mark paid
    Orders API->>Order Events: order placed
    Orders API-->>Storefront: order number
    Order Events->>Notifications: order placed
    Notifications->>Orders API: get order
    Notifications->>Email Provider: send confirmation
```
