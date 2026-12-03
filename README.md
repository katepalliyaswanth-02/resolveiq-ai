
//*
# ShopSphere — Full-Stack E-Commerce Platform

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-336791) ![Prisma](https://img.shields.io/badge/Prisma-6.19-2D3748) ![Tests](https://img.shields.io/badge/Tests-478%20passed-brightgreen)

ShopSphere is a full-stack e-commerce portfolio project that brings product discovery, shopping cart management, customer authentication, checkout and inventory administration together in a single web application.

The project demonstrates a complete development workflow: reusable frontend components, validated backend APIs, relational database design, search algorithms, transactional order creation, automated testing and production builds.

> **Project status:** V1 implemented. The recorded final local build passed all 478 automated tests. Public deployment and additional end-to-end checkout and admin security verification remain pending.

## Table of contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Application routes](#application-routes)
- [API endpoints](#api-endpoints)
- [Database design](#database-design)
- [How the application works](#how-the-application-works)
- [Testing and verification](#testing-and-verification)
- [Security and limitations](#security-and-limitations)
- [Future improvements](#future-improvements)

## Features

| Module | Functionality |
| --- | --- |
| Product catalog | Product cards, prices, ratings, categories, brands and stock availability |
| Product details | Image gallery, descriptions, specifications and related products |
| Search | Weighted keyword relevance, category and brand filters, price ranges, ratings, availability, sorting and pagination |
| Recommendations | Related products ranked using product similarity |
| Shopping cart | Add, remove and update quantities; calculate totals; persist cart in browser storage |
| Wishlist | Save products for later browsing |
| Authentication | Registration, login, logout and database-backed sessions |
| Checkout | Delivery details, Cash on Delivery (COD), server-side price calculation and transactional stock deductions |
| Order history | Customers can view their own orders |
| Admin dashboard | Role-protected product inventory updates and product, customer and order counts |

## Technology stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| Frontend | React 19, Next.js 16 | Component-based interface and App Router |
| Language | TypeScript | Type safety across frontend and backend |
| Styling | Tailwind CSS 4 | Responsive UI styling |
| Icons | Lucide React | Interface icons |
| Backend | Next.js Route Handlers and Server Actions | API requests and server-side mutations |
| Validation | Zod | Runtime input validation |
| Database | PostgreSQL 17 | Persistent relational data |
| ORM | Prisma 6.19 | Database queries, schema and migrations |
| Authentication | Password hashing and HTTP-only session cookies | Account and session management |
| Testing | Node.js Test Runner, TypeScript | Automated regression and type checks |

## Architecture

```mermaid
flowchart TD
    U[Customer or administrator] --> UI[Next.js pages and React components]
    UI --> C[Cart and wishlist state]
    UI --> S[Route handlers and server actions]
    S --> V[Validation and authorization]
    V --> P[Prisma ORM]
    P --> DB[(PostgreSQL)]
```

The browser renders the storefront and handles user interactions. Server-side code validates requests, checks permissions and accesses PostgreSQL through Prisma. Database credentials stay on the server.

## Project structure

The following is a simplified view of the main project directories.

```text
shopsphere/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── public/
├── scripts/
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── account/
│   │   ├── admin/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── login/
│   │   ├── orders/
│   │   ├── products/[id]/
│   │   ├── register/
│   │   ├── search/
│   │   ├── wishlist/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── tests/
├── prisma.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Getting started

### Prerequisites

- Node.js 22 LTS (recommended)
- npm and Git
- PostgreSQL 17 or a compatible PostgreSQL server
- A PostgreSQL database and user with permission to apply migrations

### 1. Clone the repository

```bash
git clone https://github.com/katepalliyaswanth-02/shopshere.git
cd shopshere
npm ci
```

The clone command assumes the repository has been published and is accessible to you.

### 2. Configure the database

Create a PostgreSQL database named `shopsphere_db` and a login role with access to it. For example, in a fresh local PostgreSQL instance, run the following as a database administrator after replacing the placeholder password:

```sql
CREATE ROLE shopsphere_app LOGIN PASSWORD 'REPLACE_WITH_A_STRONG_PASSWORD';
CREATE DATABASE shopsphere_db OWNER shopsphere_app;
```

Create a `.env` file in the project root:

```dotenv
DATABASE_URL="postgresql://shopsphere_app:YOUR_PASSWORD@localhost:5433/shopsphere_db?schema=public"
```

Replace `YOUR_PASSWORD` with your actual password (URL-encode reserved characters). The original development environment uses port `5433`; use `5432` or another port if that is how your PostgreSQL server is configured. Never commit `.env` to GitHub.

### 3. Initialize Prisma and seed the catalog

```bash
npm run db:generate
npx prisma migrate deploy
npm run db:seed
npm run db:status
```

Migrations create the database tables. Seeding populates the initial product catalog. Use a development database when experimenting; do not reset a database containing important orders or accounts.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Run a production build locally

```bash
npm run build
npm run start
```

Use HTTPS for a deployed application. Production session cookies may require HTTPS; do not disable secure cookies on a public deployment.

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage and product catalog |
| `/products/[id]` | Individual product details |
| `/search` | Search, filters and sorting |
| `/cart` | Shopping cart |
| `/wishlist` | Saved products |
| `/register` | Create an account |
| `/login` | Sign in |
| `/account` | Customer account |
| `/checkout` | Delivery details and COD checkout |
| `/orders` | Customer order history |
| `/admin` | Administrator inventory dashboard |

## API endpoints

| Endpoint | Purpose |
| --- | --- |
| `GET /api/health` | Application health check |
| `GET /api/products` | Product catalog and search queries |
| `GET /api/products/[id]` | Individual product data |
| `GET /api/categories` | Product categories |
| `GET /api/brands` | Product brands |
| `/api/auth` | Authentication operations |
| `POST /api/orders` | Authenticated order creation |

Example catalog request:

```text
http://localhost:3000/api/products?q=bluetooth
```

## Database design

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : contains
    BRAND ||--o{ PRODUCT : supplies
    PRODUCT ||--o| PRODUCT_DETAIL : has
    USER ||--o{ SESSION : owns
    USER ||--o{ ORDER : places
    ORDER ||--o{ ORDER_ITEM : contains
```

| Model | Responsibility |
| --- | --- |
| Category | Product grouping |
| Brand | Product manufacturer or brand |
| Product | Catalog information, prices and stock quantities |
| ProductDetail | Descriptions and structured product details |
| User | Account details, password hash and role |
| Session | Hashed session token and expiration |
| Order | Customer, delivery details, total and status |
| OrderItem | Product ID, historical product name, price and quantity |

Order items store product name and price snapshots so historical orders are not changed by later catalog price updates.

## How the application works

### Search and recommendations

Search normalizes keywords, matches them against fields such as product name, SKU, brand, category and descriptions, and ranks eligible products using weighted relevance. Explicit sorting and pagination are supported. Recommendations use product similarity rather than a trained machine-learning model.

### Shopping cart

Cart operations validate product IDs and quantities. Browser storage preserves cart state across visits. For example, two units of a product priced at ₹500 have a line total of ₹1,000. The checkout backend recalculates the actual order total from database prices rather than trusting browser totals.

### Authentication and admin access

Passwords are stored as hashes. Session tokens are represented by HTTP-only cookies, with token hashes and expiry times stored in PostgreSQL. Customers have the `CUSTOMER` role by default. Admin actions check for the `ADMIN` role on the server.

To demonstrate admin access locally, register a dedicated test account, open `npm run db:studio`, and change only that trusted account's role to `ADMIN` in the User model. Sign in again if necessary. Do not expose Prisma Studio publicly or allow users to assign themselves administrator privileges.

### Checkout and inventory

1. The customer signs in and adds products to the cart.
2. Checkout collects delivery details.
3. The server validates the request and checks available stock.
4. A database transaction deducts stock and creates the order and order items.
5. If an item has insufficient stock, the transaction fails and rolls back its changes.
6. After successful order creation, the frontend clears the cart and navigates to order history.

The current payment method is Cash on Delivery; no online payment gateway is integrated.

## Testing and verification

The recorded final local verification completed successfully:

| Check | Result |
| --- | --- |
| Prisma schema validation | Passed |
| Database migration status | 4 migrations, up to date |
| TypeScript type checking | Passed |
| Automated tests | 478 passed, 0 failed |
| Cart and search type tests | Passed |
| Production build | Passed |
| Source backup | Created |

Run the checks yourself:

```bash
npm run db:validate
npm run db:status
npm run typecheck
npm test
npm run test:types
npm run test:search-types
npm run build
```

The automated tests cover password hashing, cart behavior, catalog validation, search matching and relevance, recommendations, pagination and related utilities. These results do not establish full end-to-end coverage of checkout or administrator operations.

## Security and limitations

- Keep database credentials, environment files, backups and private keys out of Git.
- Use HTTPS and appropriate production cookie settings.
- Server-side authorization and transactional stock checks are implemented, but additional live security and concurrency tests are needed.
- Duplicate-order idempotency is not implemented; retrying an order request can create another order.
- The admin dashboard supports inventory updates, not full product CRUD or advanced order fulfillment.
- The application is a portfolio V1, not an independently audited production commerce service.

## Future improvements

- Public deployment with a managed PostgreSQL database
- End-to-end authentication, checkout and authorization tests
- Duplicate-order protection and request rate limiting
- Online payment integration and payment verification
- Full product CRUD, order fulfillment and shipment tracking
- CI/CD, accessibility checks and performance monitoring

## Author

**Yaswanth** — [GitHub profile](https://github.com/katepalliyaswanth-02)

Built as a full-stack development portfolio project to demonstrate practical frontend, backend, database and software testing skills.


//*
