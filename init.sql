-- =========================
-- CREATE DATABASES
-- =========================

CREATE DATABASE db1;
CREATE DATABASE db2;

-- =========================
-- DB1 SETUP
-- =========================
\connect db1;

-- Schemas
CREATE SCHEMA sales;
CREATE SCHEMA hr;

-- Tables in sales schema
CREATE TABLE sales.customers (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE sales.orders (
  id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES sales.customers(id),
  amount NUMERIC(10,2),
  created_at TIMESTAMP DEFAULT now()
);

-- Tables in hr schema
CREATE TABLE hr.employees (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  hired_at DATE
);

-- Seed data
INSERT INTO sales.customers (name, email)
VALUES
  ('Alice', 'alice@test.com'),
  ('Bob', 'bob@test.com');

INSERT INTO sales.orders (customer_id, amount)
VALUES
  (1, 120.50),
  (2, 75.00);

INSERT INTO hr.employees (name, role, hired_at)
VALUES
  ('Jane Manager', 'Manager', '2022-01-15'),
  ('John Dev', 'Developer', '2023-06-01');

-- =========================
-- DB2 SETUP
-- =========================
\connect db2;

-- Schemas
CREATE SCHEMA analytics;

-- Tables
CREATE TABLE analytics.events (
  id SERIAL PRIMARY KEY,
  event_name TEXT NOT NULL,
  user_id INT,
  created_at TIMESTAMP DEFAULT now()
);

INSERT INTO analytics.events (event_name, user_id)
VALUES
  ('page_view', 1),
  ('button_click', 2),
  ('signup', 3);
