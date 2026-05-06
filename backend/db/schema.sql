CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

-- ── Core tables ──────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS categories (
  id   INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS sub_categories (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  slug        VARCHAR(100) NOT NULL,
  category_id INT NOT NULL,
  UNIQUE KEY uq_slug_cat (slug, category_id),
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS products (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  name           VARCHAR(255) NOT NULL,
  price          DECIMAL(10, 2) NOT NULL,
  description    TEXT,
  image_url      VARCHAR(500),
  subcategory_id INT,
  FOREIGN KEY (subcategory_id) REFERENCES sub_categories(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS users (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(100) NOT NULL UNIQUE,
  email      VARCHAR(255) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── Seed categories ───────────────────────────────────────────

INSERT IGNORE INTO categories (name, slug) VALUES
('Electronics', 'electronics'),
('Fashion',     'fashion'),
('Books',       'books'),
('Home & Kitchen', 'home-kitchen'),
('Sports',      'sports');

-- ── Seed sub_categories ───────────────────────────────────────

INSERT IGNORE INTO sub_categories (name, slug, category_id) VALUES
-- Electronics
('Smartphones',    'smartphones',    (SELECT id FROM categories WHERE slug='electronics')),
('Laptops',        'laptops',        (SELECT id FROM categories WHERE slug='electronics')),
('Audio',          'audio',          (SELECT id FROM categories WHERE slug='electronics')),
('Accessories',    'accessories',    (SELECT id FROM categories WHERE slug='electronics')),
-- Fashion
('Men',            'men',            (SELECT id FROM categories WHERE slug='fashion')),
('Women',          'women',          (SELECT id FROM categories WHERE slug='fashion')),
('Footwear',       'footwear',       (SELECT id FROM categories WHERE slug='fashion')),
-- Books
('Fiction',        'fiction',        (SELECT id FROM categories WHERE slug='books')),
('Non-Fiction',    'non-fiction',    (SELECT id FROM categories WHERE slug='books')),
('Technology',     'technology',     (SELECT id FROM categories WHERE slug='books')),
-- Home & Kitchen
('Cookware',       'cookware',       (SELECT id FROM categories WHERE slug='home-kitchen')),
('Furniture',      'furniture',      (SELECT id FROM categories WHERE slug='home-kitchen')),
-- Sports
('Fitness',        'fitness',        (SELECT id FROM categories WHERE slug='sports')),
('Outdoor',        'outdoor',        (SELECT id FROM categories WHERE slug='sports'));

-- ── Seed products ─────────────────────────────────────────────

INSERT INTO products (name, price, description, image_url, subcategory_id) VALUES
('Wireless Headphones', 59.99, 'Over-ear noise cancelling headphones', 'https://placehold.co/300x200?text=Headphones', (SELECT id FROM sub_categories WHERE slug='audio'          AND category_id=(SELECT id FROM categories WHERE slug='electronics'))),
('Mechanical Keyboard', 89.99, 'Compact TKL mechanical keyboard',      'https://placehold.co/300x200?text=Keyboard',   (SELECT id FROM sub_categories WHERE slug='accessories'    AND category_id=(SELECT id FROM categories WHERE slug='electronics'))),
('USB-C Hub',           34.99, '7-in-1 USB-C multiport adapter',       'https://placehold.co/300x200?text=USB+Hub',    (SELECT id FROM sub_categories WHERE slug='accessories'    AND category_id=(SELECT id FROM categories WHERE slug='electronics')));
