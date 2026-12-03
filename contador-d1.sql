CREATE TABLE IF NOT EXISTS contador (
  id TEXT PRIMARY KEY,
  visitas INTEGER NOT NULL DEFAULT 0
);

INSERT OR IGNORE INTO contador (id, visitas) VALUES ('global', 0);
