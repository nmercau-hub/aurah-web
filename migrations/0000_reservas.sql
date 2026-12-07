CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY NOT NULL,
  product_id TEXT NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 3),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  status TEXT NOT NULL DEFAULT 'nueva' CHECK (status IN ('nueva','confirmada','cancelada')),
  payment_link TEXT
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS reservations_product_status ON reservations (product_id, status);
