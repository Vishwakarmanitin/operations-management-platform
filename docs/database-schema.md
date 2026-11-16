# RBHU Operations Management Platform — Database Schema

## 1. Database Overview

The application uses PostgreSQL as its relational database, accessed through Prisma ORM.

The database currently contains three primary models:

1. User
2. Customer
3. Shipment

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    User {
        string id PK
        string name
        string email UK
        string passwordHash
        enum role
        datetime createdAt
        datetime updatedAt
    }

    Customer {
        string id PK
        string name
        string email UK
        string phone
        string address
        datetime createdAt
        datetime updatedAt
        datetime deletedAt
    }

    Shipment {
        string id PK
        string trackingNo UK
        string description
        enum status
        string customerId FK
        datetime createdAt
        datetime updatedAt
    }

    Customer ||--o{ Shipment : has
```

## 3. Table Definitions

### User

Stores application authentication information.

| Column | Type | Description |
|---|---|---|
| id | String (UUID) | Primary key |
| name | String | User's name |
| email | String | Unique email address |
| passwordHash | String | bcrypt-hashed password |
| role | UserRole | ADMIN or STAFF |
| createdAt | DateTime | Record creation timestamp |
| updatedAt | DateTime | Last modification timestamp |

### Customer

Stores customer details.

| Column | Type | Description |
|---|---|---|
| id | String (UUID) | Primary key |
| name | String | Customer name |
| email | String | Unique email address |
| phone | String? | Optional phone number |
| address | String? | Optional address |
| createdAt | DateTime | Record creation timestamp |
| updatedAt | DateTime | Last modification timestamp |
| deletedAt | DateTime? | Soft deletion timestamp |

**Soft Deletion:** Customer records are not physically deleted. Instead, `deletedAt` is populated with the deletion timestamp. Normal customer listings exclude records where this field is not null.

### Shipment

Stores shipment and tracking information.

| Column | Type | Description |
|---|---|---|
| id | String (UUID) | Primary key |
| trackingNo | String | Unique tracking number |
| description | String? | Optional shipment description |
| status | ShipmentStatus | Current shipment status |
| customerId | String | Foreign key referencing Customer |
| createdAt | DateTime | Record creation timestamp |
| updatedAt | DateTime | Last modification timestamp |

## 4. Enumerations

### UserRole

- ADMIN
- STAFF

### ShipmentStatus

- PENDING
- PROCESSING
- SHIPPED
- IN_TRANSIT
- DELIVERED
- CANCELLED

## 5. Relationships

**Customer to Shipment: One-to-Many**

- One customer can have multiple shipments.
- Each shipment belongs to one customer.
- `Shipment.customerId` references `Customer.id`.

The User model currently stores authentication and role information separately; it is not directly associated with customer or shipment records.

## 6. Indexes and Constraints

- User email: Unique constraint.
- Customer email: Unique constraint.
- Shipment tracking number: Unique constraint.
- Customer deletedAt: Index for soft-deletion filtering.
- Shipment customerId: Foreign key relationship.

## 7. Data Integrity

- UUIDs are generated for primary keys.
- Required fields are enforced through Prisma schema definitions.
- Unique constraints prevent duplicate emails and tracking numbers.
- Zod validates incoming API data.
- Prisma manages database interactions.
- Created and updated timestamps support record auditing.

## 8. Migrations

Database schema changes are managed through Prisma migrations.

The current migrations include:

- `20261115124954_init`
- `20261115144113_add_user_auth`

Migrations provide a version-controlled history of database changes.
