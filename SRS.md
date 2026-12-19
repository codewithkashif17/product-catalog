# SOFTWARE REQUIREMENTS SPECIFICATION

## Product Catalog Management System



> A responsive web application for organizing products, categories, suppliers, and stock.

### Contents

1. [Purpose and scope](#1-purpose-and-scope)
2. [System requirements](#2-system-requirements)
3. [Database design and ERD](#3-database-design-and-erd)
4. [API and response rules](#4-api-and-response-rules)
5. [Quality and acceptance criteria](#5-quality-and-acceptance-criteria)
6. [Submission schedule](#6-submission-schedule)

---

## 1. Purpose and scope

Product Catalog helps a catalog operator maintain product information and review stock. The browser-based frontend uses **HTML, CSS, Bootstrap 5, and JavaScript ES modules**. It sends requests with JavaScript `fetch` to an **Express.js REST API**, which stores data in **PostgreSQL**.

The application supports product search and category filtering, product details, add/edit forms, category and supplier management, and an inventory dashboard. The project does not include sign-in, user roles, sales, payments, or purchasing.

**Users and environment:** A catalog operator uses a modern mobile or desktop browser. Node.js and PostgreSQL are required. Express serves the complete application at `http://localhost:3000`; VS Code Live Server on port `5500` can serve the frontend during development while the backend runs on port `3000`.

**Key assumptions:** The database and `database/schema.sql` are initialized before use. Every product must belong to one category; a supplier is optional. The dashboard considers stock of five units or less to be low.

## 2. System requirements

### 2.1 Functional requirements

| ID | The system shall... |
|---|---|
| FR-01 | Provide six responsive pages: home, products, product form, product detail, categories & suppliers, and dashboard. |
| FR-02 | Support create, read, update, and delete operations for products, categories, and suppliers using `POST`, `GET`, `PUT`, and `DELETE`. |
| FR-03 | Let users search products by name and filter the product list by category. |
| FR-04 | Validate forms in the browser and on the server. Require product name, non-negative price, whole-number non-negative stock, and category; require category/supplier names; validate supplier email when provided. |
| FR-05 | Show clear success and error messages in the frontend. |
| FR-06 | Return JSON errors using centralized Express error-handling middleware and the status codes in Section 4. |
| FR-07 | Load database settings from `backend/.env`; keep credentials out of application source code and source control. |
| FR-08 | Display dashboard totals for products, categories, suppliers, stock value, low-stock products, and product counts by category. |

### 2.2 User pages

| Page | Main task |
|---|---|
| Home | Navigate to catalog tasks and view recently added products. |
| Products | Search, filter, inspect, add, edit, or delete products. |
| Product form | Add or edit a product with client-side validation. |
| Product detail | View a product's description, category, supplier, price, and stock. |
| Categories & Suppliers | Create, edit, and delete categories and suppliers. |
| Dashboard | Review inventory totals and low-stock information. |

## 3. Database design and ERD

The database has three primary tables. `id` is the primary key in each table. Category names are unique. Foreign keys connect products to their category and optional supplier.

### 3.1 Entity relationship diagram

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : categorizes
    SUPPLIERS o|--o{ PRODUCTS : supplies

    CATEGORIES {
        int id PK
        varchar name UK
        varchar description
    }

    SUPPLIERS {
        int id PK
        varchar name
        varchar email
        varchar phone
    }

    PRODUCTS {
        int id PK
        varchar name
        text description
        numeric price
        int stock
        int category_id FK
        int supplier_id FK
        timestamp created_at
    }
```

**How to read the ERD:** One category can have many products; each product has exactly one category. A supplier can be linked to many products; a product may have no supplier or one supplier. Deleting a supplier clears its product references. A category used by products cannot be deleted.

### 3.2 Data rules

| Table | Main fields and constraints |
|---|---|
| `categories` | `id` primary key; `name` required, unique, up to 100 characters; optional description. |
| `suppliers` | `id` primary key; required name; optional email and phone. |
| `products` | `id` primary key; required name; optional description; `price NUMERIC(10,2)`; `stock INTEGER` default `0`; required `category_id`; optional `supplier_id`; creation timestamp. |

The API rejects negative price/stock and fractional stock. PostgreSQL enforces keys, category-name uniqueness, and foreign-key relationships.

## 4. API and response rules

All endpoints are prefixed with `/api`. Collection `GET` requests return lists; `GET /:id` returns one record.

| Resource | Available operations |
|---|---|
| Products | `GET /api/products`, `GET /api/products/:id`, `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id` |
| Categories | `GET /api/categories`, `GET /api/categories/:id`, `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id` |
| Suppliers | `GET /api/suppliers`, `GET /api/suppliers/:id`, `POST /api/suppliers`, `PUT /api/suppliers/:id`, `DELETE /api/suppliers/:id` |
| Dashboard | `GET /api/dashboard` |

The product list accepts optional `search` and `category_id` query parameters.

| Status | Meaning |
|---|---|
| `200` | Request succeeded (read, update, or delete). |
| `201` | Record created. |
| `400` | Invalid input, duplicate category name, or invalid database reference. |
| `404` | Requested record or API route was not found. |
| `500` | Unexpected server error. |

## 5. Quality and acceptance criteria

- **Usability:** Consistent navigation, clear validation, and readable success/error messages.
- **Responsive design:** Layouts adapt to mobile and desktop screens using Bootstrap and responsive CSS.
- **Maintainability:** Shared frontend API/UI helpers and page-specific JavaScript modules; organized backend routes, database configuration, validation, and error handling.
- **Data protection:** Database credentials are read from `.env`, not hard-coded in source.

The project is accepted when the database schema initializes; all three data resources support CRUD; documented validation and status codes work; all six pages load and communicate with the API; and the dashboard displays the listed inventory summaries.

## 6. Submission schedule

- Submit the source code to GitHub with meaningful commits.
- Submit the project in soft copy and this SRS in both hard copy and soft copy.
- The SRS must not exceed four pages. For printing, use A4 portrait, standard margins, and 10-11 pt body text; check print preview.
- The supplied brief lists the project deadline as **12 January 2027** and the viva cutoff as **12 January 2026**. Confirm the viva date with the instructor because it precedes the project deadline.
