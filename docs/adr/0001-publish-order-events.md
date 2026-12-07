---
status: accepted
date: 2026-11-20
deciders: [orders-team]
diagrams: [context.md, checkout.md]
---

# Publish order events instead of calling other services

## Context and Problem Statement

The Ledger and future services need to know about every order placed. Calling each of them from the Orders API would couple the Order Service to all of them.

## Decision Outcome

Chosen option: the Orders API publishes an "order placed" event to Order Events, and other services subscribe. The Order Service knows nothing about who listens.
