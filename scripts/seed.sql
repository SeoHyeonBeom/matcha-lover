-- Extensions
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE IF NOT EXISTS cafes (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  photo_url TEXT
);

CREATE TABLE IF NOT EXISTS drinks (
  id SERIAL PRIMARY KEY,
  cafe_id INTEGER REFERENCES cafes(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  ingredients TEXT DEFAULT '',
  is_matcha BOOLEAN DEFAULT TRUE,
  avg_rating NUMERIC(3,2) DEFAULT 0,
  photo_url TEXT
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  drink_id INTEGER REFERENCES drinks(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_drinks_name_trgm ON drinks USING gin (name gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_drinks_ing_trgm ON drinks USING gin (ingredients gin_trgm_ops);

INSERT INTO cafes(name, address, lat, lng, photo_url) VALUES
 ('Matcha House', '123 Green St', 30.612, -96.341, NULL),
 ('Zen Tea Lab', '55 Calm Ave', 30.620, -96.335, NULL)
ON CONFLICT DO NOTHING;

INSERT INTO drinks(cafe_id, name, description, ingredients, is_matcha, avg_rating) VALUES
 (1, 'Matcha Strawberry Latte', 'Creamy latte with strawberries', 'matcha, milk, strawberry syrup', true, 4.7),
 (1, 'Iced Matcha Latte', 'Classic iced matcha latte', 'matcha, milk, ice', true, 4.6),
 (2, 'Matcha Frappe', 'Blended matcha frappe', 'matcha, milk, ice, syrup', true, 4.5),
 (2, 'Matcha Coconut Latte', 'Coconut twist', 'matcha, coconut milk', true, 4.8);
