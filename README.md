
# ddd-customer-events-starter

Starter TypeScript project with **DDD Domain Events** wired into the **Customer** aggregate.

## Features
- Domain events infrastructure (dispatcher, handlers, facade `DomainEvents`).
- `CustomerCreatedEvent` with two console handlers.
- `CustomerAddressChangedEvent` with console handler.
- Events are **dispatched from the aggregate** (constructor and `changeAddress`).
- Jest configured with a sample test.

## Requirements
- Node.js >= 18

## Install & Test
```bash
npm i
npm test
```

## Build
```bash
npm run build
```
