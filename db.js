const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./replate.db");

// USERS
db.run(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  phone TEXT,
  password TEXT,
  role TEXT
)`);

// FOOD LISTINGS
db.run(`
CREATE TABLE IF NOT EXISTS food (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  food_name TEXT,
  quantity INTEGER,
  location TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`);

// REQUESTS
db.run(`
CREATE TABLE IF NOT EXISTS requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  food_id INTEGER,
  requester_id INTEGER,
  status TEXT DEFAULT 'pending'
)`);

module.exports = db;