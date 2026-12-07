# Order Service context

```mermaid
flowchart LR
    storefront[Storefront]
    subgraph orderservice [Order Service]
        api[Orders API]
        db[(Orders DB)]
    end
    payments[Payments]
    events[[Order Events]]

    storefront -->|places orders| api
    api -->|stores orders in| db
    api -->|charges| payments
    api -->|publishes order placed| events
```
