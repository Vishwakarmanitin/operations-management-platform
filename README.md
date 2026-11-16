# RBHU Operations Management Platform

A full-stack operations management platform developed as part of the RBHU ETG Private Limited Full Stack Engineer Technical Assessment.

The application provides customer management, shipment tracking, sales analytics, real-time notifications, and an AI-powered operational assistant.

## Features

### 1. Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected API routes.

### 2. Customer Management
- Create, view, update, and soft-delete customers.
- Search and filter customer records.
- Input validation for names, emails, and phone numbers.

### 3. Shipment Management
- Create and view shipments.
- Associate shipments with customers.
- Update shipment statuses.
- Track shipment progress.

### 4. Dashboard
- Total customer statistics.
- Shipment statistics.
- Shipment status distribution.
- Recent shipment records.

### 5. Sales Analytics
- Upload CSV sales data.
- Calculate total and average revenue.
- Analyze revenue by region.
- Identify the top five salespeople.
- Generate interactive chart data using Plotly.

### 6. AI Operations Assistant
- Chat interface for operational questions.
- OpenAI API integration.
- Conversation context and history.
- Browser-side history persistence using localStorage.
- Graceful handling of provider errors.

*Note: Live AI responses require an active OpenAI API quota.*

### 7. Real-Time Notifications
- Socket.IO integration.
- Shipment status change broadcasts.
- Automatic updates across connected clients.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL (Supabase) |
| ORM | Prisma |
| Validation | Zod |
| Authentication | JWT, bcrypt |
| Analytics | Python, Flask, Pandas, Plotly |
| AI Integration | OpenAI API |
| Real-time | Socket.IO |
| API Documentation | Swagger / OpenAPI |

## Project Structure

```text
rbhu-operations-platform/
│
├── backend/
│   ├── prisma/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── repositories/
│       ├── routes/
│       ├── schemas/
│       ├── services/
│       └── utils/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── types/
│
├── analytics/
│   ├── app.py
│   ├── requirements.txt
│   ├── sample_sales.csv
│   └── README.md
│
├── docs/
│   ├── architecture.md
│   ├── database-schema.md
│   └── azure-deployment.md
│
└── README.md
```

## Prerequisites

Install the following before running the application:

- Node.js 20 or later.
- npm.
- Python 3.11 or later.
- PostgreSQL database (or a Supabase PostgreSQL instance).
- Git.

## Installation and Setup

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd rbhu-operations-platform
```

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
DATABASE_URL="YOUR_POSTGRESQL_CONNECTION_STRING"
JWT_SECRET="YOUR_SECURE_JWT_SECRET"
OPENAI_API_KEY="YOUR_OPENAI_API_KEY"
```

Apply database migrations:

```bash
npx prisma migrate deploy
```

Generate the Prisma client:

```bash
npx prisma generate
```

Start the backend:

```bash
npm run dev
```

Backend URL:

`http://localhost:5000`

Swagger API documentation:

`http://localhost:5000/api-docs`

Health check:

`http://localhost:5000/api/health`

### 2. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

### 3. Analytics Service Setup

Open another terminal from the project root:

```bash
cd analytics
python -m venv .venv
```

Activate the environment on Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the analytics service:

```bash
python app.py
```

Analytics URL:

`http://localhost:5001`

Health check:

`http://localhost:5001/health`

### CSV Format

The analytics endpoint expects a CSV file containing these columns:

```csv
salesperson,revenue,region
Amit,50000,West
Priya,75000,North
Rahul,60000,South
```

Upload the CSV using:

`POST http://localhost:5001/analyze`

The request must use `multipart/form-data` with the file field named `file`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### Customers

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/customers` | Create customer |
| GET | `/api/customers` | List customers |
| GET | `/api/customers/:id` | Get customer |
| PATCH | `/api/customers/:id` | Update customer |
| DELETE | `/api/customers/:id` | Soft-delete customer |

### Shipments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/shipments` | Create shipment |
| GET | `/api/shipments` | List shipments |
| GET | `/api/shipments/:id` | Get shipment |
| PATCH | `/api/shipments/:id/status` | Update shipment status |

### AI Assistant

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/chat` | Send a chat message |

All protected endpoints require a JWT Bearer token.

## Real-Time Events

The backend broadcasts the following Socket.IO event:

**Event:** `shipment_status_changed`

Payload:

```json
{
  "shipmentId": "shipment-uuid",
  "status": "PROCESSING"
}
```

Connected frontend clients listen for this event and update shipment information automatically.

## Environment Variables

| Variable | Purpose |
|---|---|
| PORT | Backend server port |
| DATABASE_URL | PostgreSQL connection string |
| JWT_SECRET | JWT signing secret |
| OPENAI_API_KEY | OpenAI API credential |

Never commit actual `.env` files or API credentials to GitHub.

## Documentation

Additional project documentation is available in the `docs/` directory:

- [System Architecture](docs/architecture.md)
- [Database Schema](docs/database-schema.md)
- [Azure Deployment Design](docs/azure-deployment.md)

## Security

- JWT-based authentication.
- bcrypt password hashing.
- Zod request validation.
- Helmet security headers.
- CORS configuration.
- Environment-based secret management.
- Customer soft deletion.
- Database constraints and migrations.

## Deployment

The proposed Azure deployment architecture uses:

- Azure App Service.
- Azure Database for PostgreSQL.
- Microsoft Entra ID.
- Azure Key Vault.
- Azure Virtual Network.
- Azure Monitor.

The Azure architecture is documented as a deployment proposal. Live Azure resources have not been provisioned.

## Future Enhancements

- Persistent server-side chat history.
- Granular role-based access control.
- Redis-backed Socket.IO scaling.
- Automated CI/CD deployment.
- Advanced shipment tracking.
- Centralized monitoring and logging.

## Author

**Nitin Vishwakarma**

Full Stack Engineer — Technical Assessment

