# Booking Platform API (WhatsApp -> Website -> Booking -> Payment)

This repository is a modular NestJS monolith designed for your rental booking platform MVP, with clear boundaries for future microservice extraction.

## Implemented Domain Modules

- `VehicleModule`: inventory, listing, filtering (`city`, `type`)
- `BookingModule`: booking creation, 15-minute reservation lock, lifecycle status updates, cancellation
- `CustomerModule`: customer profile storage
- `PaymentModule`: payment link generation + webhook processing + booking paid transition
- `WhatsAppModule`: inbound webhook handling, outbound send stub, booking-link generation
- `NotificationModule`: event dispatch abstraction (ready for queue consumers)
- `HealthModule`: health check endpoint

## Architecture Notes

- API prefix: `/api/v1`
- Database: PostgreSQL (TypeORM entities are defined)
- Cache/session/lock support: Redis planned (currently scaffolded via infra config)
- Async integration pattern: outbox table (`outbox_events`) for reliable event publishing

## Key Endpoints

- `GET /api/v1/cars`
- `GET /api/v1/cars?city=abuja&type=suv`
- `GET /api/v1/cars/:id`
- `POST /api/v1/cars`

- `POST /api/v1/customers`
- `GET /api/v1/customers/:id`

- `POST /api/v1/bookings`
- `GET /api/v1/bookings/:id`
- `PATCH /api/v1/bookings/:id`
- `POST /api/v1/bookings/:id/cancel`

- `POST /api/v1/payments/link`
- `POST /api/v1/payments/webhook`

- `POST /api/v1/webhooks/whatsapp`
- `POST /api/v1/whatsapp/send`
- `POST /api/v1/whatsapp/booking-link`

## Run Locally

1. Copy env:
```bash
cp .env.example .env
```

2. Start infra:
```bash
docker compose up -d
```

3. Install dependencies:
```bash
npm install
```

4. Run API:
```bash
npm run start:dev
```

## Migration Path to Microservices

When traffic grows, extract modules with minimal API changes:

1. `PaymentModule` -> `payment-service`
2. `NotificationModule` + outbox worker -> `notification-service`
3. `WhatsAppModule` -> `whatsapp-service`
4. `VehicleModule` and `BookingModule` as separate services

Keep the same public REST contracts behind API Gateway.
