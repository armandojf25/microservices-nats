# Microservices with NATS

Event-driven microservices architecture using NATS JetStream.

## Architecture
```
Client → Gateway (Fastify) → NATS → Services
                                   ├── Users
                                   ├── Orders
                                   └── Notifications (event listener)
```

## Services
| Service | Description |
|---------|-------------|
| Gateway | HTTP API → NATS bridge |
| Users | User management |
| Orders | Order processing |
| Notifications | Event-driven notifications |

## Stack
- Node.js 20 + TypeScript 5.3
- Fastify 4.26
- NATS 2.10 (JetStream)
- Docker Compose

```bash
docker compose up
```
