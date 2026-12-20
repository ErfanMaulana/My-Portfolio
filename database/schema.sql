CREATE TABLE IF NOT EXISTS projects (
  slug TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  role TEXT NOT NULL,
  technologies TEXT NOT NULL,
  image_path TEXT NOT NULL,
  demo_url TEXT,
  repository_url TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'web',
  sort_order INTEGER NOT NULL DEFAULT 0
);
