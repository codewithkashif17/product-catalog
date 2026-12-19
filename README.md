# Product Catalog

### A simple, responsive way to manage products, categories, suppliers, and stock

Product Catalog is a full-stack web application built with HTML, CSS, JavaScript, Bootstrap, Node.js, Express, and PostgreSQL. It provides a clean interface for browsing and maintaining catalog records, plus a dashboard for reviewing stock.

## What you can do

- Browse, search, filter, add, edit, and delete products.
- Create and manage product categories and suppliers.
- View product details, including category, supplier, price, and stock.
- Review catalog totals, stock value, low-stock items, and products per category.
- Use the responsive interface on desktop and mobile screens.

## Technology

| Layer    | Tools                                                |
| -------- | ---------------------------------------------------- |
| Frontend | HTML, CSS, Bootstrap 5, native JavaScript ES modules |
| API      | Node.js, Express.js, JavaScript `fetch`              |
| Database | PostgreSQL                                           |

## Project layout

```text
C:.
│   .gitignore
│   app.js
│   dev.js
│   package.json
│   package-lock.json
│   README.md
│   SRS.md
│   vercel.json
│
├───backend
│   │   .env                       # Local credentials; do not commit
│   │   .env.example
│   │   index.js
│   │   package-lock.json
│   │   package.json
│   │   server.js
│   │
│   ├───config
│   │       db.js
│   │
│   ├───middleware
│   │       errorHandler.js
│   │       validate.js
│   │
│   └───routes
│           categories.js
│           dashboard.js
│           products.js
│           suppliers.js
│
├───database
│       schema.sql
│
└───public
    │   dashboard.html
    │   index.html
    │   manage.html
    │   product-detail.html
    │   product-form.html
    │   products.html
    │
    ├───css
    │       style.css
    │
    └───js
            api.js
            common.js
            dashboard.js
            home.js
            manage.js
            product-detail.js
            product-form.js
            products.js
```

## Run locally (Windows / PowerShell)

### 1. Prepare PostgreSQL

Install Node.js and PostgreSQL, then create the database and load the schema from the project folder:

```powershell
createdb -U postgres product_catalog
psql -U postgres -d product_catalog -f database/schema.sql
```

Alternatively, create the database and run `database/schema.sql` using pgAdmin.

### 2. Configure and start the application

From the project root, install the project dependencies:

```powershell
npm install
Copy-Item backend\.env.example backend\.env
```

Edit `backend\.env` with the connection details for your local PostgreSQL instance. The settings are `PORT`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`. For a managed PostgreSQL database, set `DATABASE_URL` and `DB_SSL=true`. Keep real credentials in `.env` or your hosting provider's environment settings, not in source files or GitHub.

```powershell
npm start
```

### 3. Open the application

Visit **http://localhost:3000**. Express serves the frontend and API from the same origin. You can also use VS Code Live Server on port **5500** while the backend is running on port **3000**; the frontend sends its API requests to the backend automatically.

## Deploy to Vercel

The repository uses two Vercel services: `app` uses the Express entrypoint `app.js` to serve static pages and assets from `public/`, while `backend` runs the API from `backend/index.js`. The root `vercel.json` routes `/api/*` to `backend` and all other public paths to `app`. The browser calls the API through the public `/api` path, so there is no server-to-server service binding in this setup. Product data still requires a separate, managed PostgreSQL database; Vercel does not host the database for this project.

1. Create a PostgreSQL database with a managed provider and run `database/schema.sql` once using that provider's SQL console.
2. In Vercel, import this GitHub repository and keep the **Root Directory** set to the repository root so Vercel can read the multi-service `vercel.json`.
3. Add these environment variables to the Vercel project:
   - `DATABASE_URL`: the managed database's PostgreSQL connection string. Prefer the provider's pooled connection URL for serverless deployments when available.
   - `DB_SSL`: `true` (TLS certificate verification remains enabled).
4. Deploy the project. Set the same database variables for each Vercel environment you use, then redeploy after changing them.

For local development with a managed database, use those same `DATABASE_URL` and `DB_SSL` settings in `backend\.env`. The existing `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` settings remain available for local PostgreSQL.

## Frontend modules

Each screen loads one native JavaScript ES module. `api.js` handles JSON API requests, while `common.js` contains shared navigation, message, escaping, and price-formatting helpers. The page modules (`home.js`, `products.js`, `product-form.js`, `product-detail.js`, `manage.js`, and `dashboard.js`) contain screen-specific behavior. No frontend build step or additional package is required.

## API reference

All endpoints are prefixed with `/api`. Collection `GET` endpoints return lists; `GET /:id` returns one record.

| Resource   | List / read                              | Create             | Update                | Delete                   |
| ---------- | ---------------------------------------- | ------------------ | --------------------- | ------------------------ |
| Products   | `GET /products`, `GET /products/:id`     | `POST /products`   | `PUT /products/:id`   | `DELETE /products/:id`   |
| Categories | `GET /categories`, `GET /categories/:id` | `POST /categories` | `PUT /categories/:id` | `DELETE /categories/:id` |
| Suppliers  | `GET /suppliers`, `GET /suppliers/:id`   | `POST /suppliers`  | `PUT /suppliers/:id`  | `DELETE /suppliers/:id`  |
| Dashboard  | `GET /dashboard`                         | —                  | —                     | —                        |

Product listing supports `?search=mouse` and `?category_id=1`. The dashboard returns product, category, and supplier totals; stock value; products with five or fewer items in stock; and product counts by category.

**Example request**

```http
POST /api/products
Content-Type: application/json

{
  "name": "Keyboard",
  "price": 2500,
  "stock": 10,
  "category_id": 1
}
```

**Common status codes:** `200` request succeeded · `201` record created · `400` invalid input or database relationship · `404` resource or route not found · `500` unexpected server error.
