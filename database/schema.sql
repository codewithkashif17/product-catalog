-- Create the database first (run once):  createdb product_catalog
-- Then run this file:  psql -d product_catalog -f database/schema.sql

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS suppliers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100),
  phone VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  supplier_id INTEGER REFERENCES suppliers(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data
INSERT INTO categories (name, description) VALUES
  ('Electronics', 'Phones, laptops and gadgets'),
  ('Clothing', 'Men and women clothes'),
  ('Books', 'Study and story books')
ON CONFLICT (name) DO NOTHING;

INSERT INTO suppliers (name, email, phone) VALUES
  ('Tech World', 'info@techworld.pk', '0300-1111111'),
  ('Fashion Hub', 'sales@fashionhub.pk', '0321-2222222');

INSERT INTO products (name, description, price, stock, category_id, supplier_id) VALUES
  ('Wireless Mouse', 'Silent 2.4GHz wireless mouse', 1500, 25, 1, 1),
  ('Cotton T-Shirt', 'Soft cotton, size medium', 900, 4, 2, 2),
  ('Learning JavaScript', 'Beginner friendly programming book', 2200, 12, 3, NULL);
