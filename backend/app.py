from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Database initialization
def init_db():
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    
    # Create tables
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS inventory (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            sku TEXT NOT NULL,
            qty INTEGER NOT NULL,
            price REAL NOT NULL
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS orders (
            id TEXT PRIMARY KEY,
            created_at TEXT NOT NULL,
            customer TEXT NOT NULL,
            item_id TEXT NOT NULL,
            item_name TEXT NOT NULL,
            sku TEXT NOT NULL,
            qty INTEGER NOT NULL,
            unit_price REAL NOT NULL,
            total REAL NOT NULL,
            FOREIGN KEY (item_id) REFERENCES inventory (id)
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            role TEXT NOT NULL,
            status TEXT NOT NULL
        )
    ''')
    
    # Seed data if empty
    cursor.execute("SELECT COUNT(*) FROM inventory")
    if cursor.fetchone()[0] == 0:
        seed_data()
    
    conn.commit()
    conn.close()

def seed_data():
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    
    # Seed inventory
    inventory_items = [
        ('i1', 'Notebook', 'NB001', 50, 50.00),
        ('i2', 'Pen Pack', 'PN001', 100, 30.00),
        ('i3', 'Stapler', 'ST001', 20, 120.00),
        ('i4', 'Paper Pack', 'PP001', 80, 80.00),
        ('i5', 'Folder', 'FL001', 40, 25.00),
        ('i6', 'USB-C Cable', 'UC001', 30, 199.00),
        ('i7', 'Mouse Pad', 'MP001', 60, 150.00),
        ('i8', 'Keyboard', 'KB001', 25, 450.00)
    ]
    
    cursor.executemany(
        "INSERT INTO inventory (id, name, sku, qty, price) VALUES (?, ?, ?, ?, ?)",
        inventory_items
    )
    
    # Seed users
    users = [
        ('u1', 'John Doe', 'john@example.com', 'Super Admin', 'Active'),
        ('u2', 'Jane Smith', 'jane@example.com', 'Admin', 'Active'),
        ('u3', 'Bob Johnson', 'bob@example.com', 'Staff', 'Active'),
        ('u4', 'Alice Brown', 'alice@example.com', 'Staff', 'Inactive')
    ]
    
    cursor.executemany(
        "INSERT INTO users (id, name, email, role, status) VALUES (?, ?, ?, ?, ?)",
        users
    )
    
    conn.commit()
    conn.close()

# API Routes
@app.route('/api/inventory', methods=['GET'])
def get_inventory():
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM inventory")
    items = cursor.fetchall()
    conn.close()
    
    return jsonify([{
        'id': item[0],
        'name': item[1],
        'sku': item[2],
        'qty': item[3],
        'price': item[4]
    } for item in items])

@app.route('/api/orders', methods=['GET'])
def get_orders():
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM orders ORDER BY created_at DESC")
    orders = cursor.fetchall()
    conn.close()
    
    return jsonify([{
        'id': order[0],
        'createdAt': order[1],
        'customer': order[2],
        'itemId': order[3],
        'itemName': order[4],
        'sku': order[5],
        'qty': order[6],
        'unitPrice': order[7],
        'total': order[8]
    } for order in orders])

@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.json
    
    # Validate required fields
    if not all(k in data for k in ['customer', 'itemId', 'qty']):
        return jsonify({'error': 'Missing required fields'}), 400
    
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    
    # Get item details
    cursor.execute("SELECT * FROM inventory WHERE id = ?", (data['itemId'],))
    item = cursor.fetchone()
    
    if not item:
        conn.close()
        return jsonify({'error': 'Item not found'}), 404
    
    # Check stock
    if item[3] < data['qty']:
        conn.close()
        return jsonify({'error': 'Not enough stock'}), 400
    
    # Create order
    order_id = f"o{datetime.now().timestamp()}"
    total = item[4] * data['qty']
    
    cursor.execute('''
        INSERT INTO orders (id, created_at, customer, item_id, item_name, sku, qty, unit_price, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (order_id, datetime.now().isoformat(), data['customer'], data['itemId'], 
          item[1], item[2], data['qty'], item[4], total))
    
    # Update inventory
    cursor.execute("UPDATE inventory SET qty = qty - ? WHERE id = ?", (data['qty'], data['itemId']))
    
    conn.commit()
    conn.close()
    
    return jsonify({'success': True, 'orderId': order_id})

@app.route('/api/users', methods=['GET'])
def get_users():
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM users")
    users = cursor.fetchall()
    conn.close()
    
    return jsonify([{
        'id': user[0],
        'name': user[1],
        'email': user[2],
        'role': user[3],
        'status': user[4]
    } for user in users])

@app.route('/api/stats', methods=['GET'])
def get_stats():
    conn = sqlite3.connect('inventory.db')
    cursor = conn.cursor()
    
    # Get inventory stats
    cursor.execute("SELECT COUNT(*), SUM(qty) FROM inventory")
    inv_stats = cursor.fetchone()
    
    # Get order stats
    cursor.execute("SELECT COUNT(*), SUM(total) FROM orders")
    order_stats = cursor.fetchone()
    
    # Get low stock items
    cursor.execute("SELECT COUNT(*) FROM inventory WHERE qty <= 10")
    low_stock = cursor.fetchone()[0]
    
    conn.close()
    
    return jsonify({
        'totalProducts': inv_stats[0] or 0,
        'totalStock': inv_stats[1] or 0,
        'totalOrders': order_stats[0] or 0,
        'totalRevenue': order_stats[1] or 0,
        'lowStockItems': low_stock
    })

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
