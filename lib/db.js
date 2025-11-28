const Database = require('better-sqlite3');
const path = require('path');

// Create database file in the project root
const dbPath = path.join(process.cwd(), 'credit_management.db');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS customers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS credits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    description TEXT,
    type TEXT DEFAULT 'credit' CHECK (type IN ('credit', 'payment')),
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers (id)
  );
`);

// Migration: Add type column if it doesn't exist
try {
  db.exec(`ALTER TABLE credits ADD COLUMN type TEXT DEFAULT 'credit' CHECK (type IN ('credit', 'payment'))`);
} catch (error) {
  // Column might already exist, ignore error
}

// Prepare statements
const statements = {
  // Customers
  insertCustomer: db.prepare('INSERT INTO customers (name, email, phone) VALUES (?, ?, ?)'),
  getAllCustomers: db.prepare('SELECT * FROM customers ORDER BY created_at DESC'),
  getCustomerById: db.prepare('SELECT * FROM customers WHERE id = ?'),
  updateCustomer: db.prepare('UPDATE customers SET name = ?, email = ?, phone = ? WHERE id = ?'),
  deleteCustomer: db.prepare('DELETE FROM customers WHERE id = ?'),

  // Credits/Payments
  insertCredit: db.prepare('INSERT INTO credits (customer_id, amount, description, type) VALUES (?, ?, ?, ?)'),
  getCreditsByCustomer: db.prepare('SELECT * FROM credits WHERE customer_id = ? ORDER BY date DESC'),
  getAllCredits: db.prepare('SELECT c.*, cu.name as customer_name FROM credits c JOIN customers cu ON c.customer_id = cu.id ORDER BY c.date DESC'),
  updateCredit: db.prepare('UPDATE credits SET amount = ?, description = ?, type = ? WHERE id = ?'),
  deleteCredit: db.prepare('DELETE FROM credits WHERE id = ?'),
};

module.exports = { db, statements };