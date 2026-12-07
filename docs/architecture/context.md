# Order Service context

```mermaid
flowchart LR
    storefront[Storefront]
    subgraph orderservice [Order Service]
        api[Orders API]
        db[(Orders DB)]
        notifications[Notifications]
    end
    payments[Payments]
    events[[Order Events]]
    emailprovider[Email Provider]

    storefront -->|places orders| api
    api -->|stores orders in| db
    api -->|charges| payments
    api -->|publishes order placed| events
    events -->|order placed| notifications
    notifications -->|reads orders from| api
    notifications -->|sends confirmation emails with| emailprovider
```
