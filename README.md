# Order Service

Part of the [archtrail](https://github.com/archtrail/archtrail) demo: a small online shop split over four repositories, gathered by [demo-hub](https://github.com/archtrail/demo-hub) ([live hub](https://archtrail.github.io/demo-hub/)).

Takes orders from the storefront, charges them through Payments and publishes order events. Owned by the orders team.

- Diagrams: [`docs/architecture`](docs/architecture), published at https://archtrail.github.io/demo-orders/
- The code in `services/` is a stub: just enough for strict mode to check that it does not change without its diagrams.
- AI coding agents are told to keep the diagrams current in [AGENTS.md](AGENTS.md); pull requests get an architecture comment from [archtrail/action](https://github.com/archtrail/action).
