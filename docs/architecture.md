# RBHU Operations Management Platform — System Architecture

## 1. Project Overview

The RBHU Operations Management Platform is a web-based application designed to manage customers, shipments, sales analytics, and operational assistance through a centralized interface.

The system follows a modular client-server architecture with separate services for the main API, analytics processing, and AI assistance.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Validation | Zod |
| Authentication | JWT, bcrypt |
| Analytics | Python, Flask, Pandas, Plotly |
| AI Integration | OpenAI API |
| Real-time communication | Socket.IO |
| API Documentation | Swagger / OpenAPI |

## 3. System Architecture

```mermaid
flowchart TD
    U[User / Browser]
    FE[React Frontend]
    API[Express REST API]
    AUTH[JWT Authentication]
    DB[(PostgreSQL Database)]
    SOCKET[Socket.IO Server]
    ANALYTICS[Flask Analytics Service]
    AI[OpenAI API]
    
    U --> FE
    FE -->|HTTP Requests| API
    FE <-->|WebSocket| SOCKET
    API --> AUTH
    API --> DB
    API --> SOCKET
    FE -->|CSV Upload| ANALYTICS
    ANALYTICS -->|Pandas Processing| ANALYTICS
    ANALYTICS -->|Plotly Chart Data| FE
    API -->|Chat Requests| AI
    AI -->|AI Response| API
```

## 4. Core Modules

### Customer Management
- Create, retrieve, update, and soft-delete customers.
- Validate incoming data using Zod.
- Exclude soft-deleted customers from normal listings.

### Shipment Management
- Create and retrieve shipments.
- Associate shipments with customers.
- Update shipment statuses.
- Broadcast status changes through Socket.IO.

### Dashboard
- Display customer and shipment statistics.
- Show shipment status distribution.
- Display recently created shipments.

### Sales Analytics
- Accept CSV uploads.
- Validate required columns and revenue values.
- Calculate revenue by region and salesperson.
- Generate summary statistics and Plotly chart data.

### AI Assistant
- Accept operational questions.
- Integrate with the OpenAI Chat Completions API.
- Maintain conversation context through message history.
- Preserve browser-side conversation history using localStorage.
- Handle provider errors gracefully.

### Real-Time Notifications
- Establish WebSocket connections through Socket.IO.
- Broadcast shipment status changes.
- Update connected frontend clients without requiring a page refresh.

## 5. Backend Architecture

The backend follows a layered architecture:

- **Routes:** Define API endpoints.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Implement business logic.
- **Repositories:** Handle database operations through Prisma.
- **Schemas:** Validate incoming data using Zod.
- **Middleware:** Handle authentication and errors.
- **Config:** Manage database, Socket.IO, and Swagger configuration.

This separation improves maintainability, testability, and code organization.

## 6. Authentication and Security

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected customer, shipment, and AI endpoints.
- Zod input validation.
- Helmet security headers.
- CORS configuration.
- Environment variables for credentials and secrets.
- Soft deletion for customer records.

## 7. Design Decisions and Trade-offs

| Decision | Reason |
|---|---|
| PostgreSQL | Relational data and transaction support |
| Prisma ORM | Type-safe database access |
| Express.js | Lightweight and familiar backend framework |
| Flask | Simple and suitable for Python-based analytics |
| Socket.IO | Event-driven real-time updates |
| JWT | Stateless authentication |
| localStorage | Simple browser-side chat persistence |

## 8. Scalability Considerations

For future production scaling:

- Deploy frontend and backend independently.
- Use managed PostgreSQL with connection pooling.
- Introduce Redis for distributed Socket.IO communication.
- Add caching for frequently accessed dashboard data.
- Use background workers for large analytics jobs.
- Add centralized monitoring and structured logging.
- Introduce rate limiting and API request throttling.

## 9. Known Limitations

- The AI integration requires an active provider API quota. Live AI responses could not be verified because the configured OpenAI account had exhausted its available credits.
- Chat history is currently stored in browser localStorage rather than persisted in the database.
- The application has been tested locally; production deployment has not been performed.
- Azure deployment is provided as a design rather than a live deployment.

## 10. Future Enhancements

- Role-based access control with granular permissions.
- Persistent user-specific chat history.
- Advanced shipment tracking and reporting.
- Automated email and notification services.
- Redis-backed real-time communication.
- Azure cloud deployment and CI/CD automation.
