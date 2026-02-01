# Python Backend for Inventory Management System

## Setup Instructions

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Installation

1. **Navigate to the backend folder:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On Mac/Linux
   source venv/bin/activate
   ```

3. **Install required packages:**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Backend

1. **Start the Flask server:**
   ```bash
   python app.py
   ```

2. **The server will start on:** `http://localhost:5000`

### API Endpoints

#### Inventory
- `GET /api/inventory` - Get all inventory items
- Response format:
  ```json
  [
    {
      "id": "i1",
      "name": "Notebook",
      "sku": "NB001",
      "qty": 50,
      "price": 50.00
    }
  ]
  ```

#### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create a new order
  - Request body:
    ```json
    {
      "customer": "Customer",
      "itemId": "i1",
      "qty": 2
    }
    ```

#### Users
- `GET /api/users` - Get all users

#### Stats
- `GET /api/stats` - Get dashboard statistics
  - Returns: totalProducts, totalStock, totalOrders, totalRevenue, lowStockItems

### Database

The backend uses SQLite database (`inventory.db`) which is automatically created when you first run the app. It includes:
- Inventory table
- Orders table
- Users table
- Sample data seeding

### Connecting Frontend

To connect your frontend to the Python backend:

1. **Include the API service** in your HTML:
   ```html
   <script src="../assets/js/api-service.js"></script>
   <script src="../assets/js/storage-api.js"></script>
   ```

2. **Replace localStorage calls** with API calls:
   - Instead of using `storage.js`, use `storage-api.js`
   - The functions have the same names but now use the API

3. **Update your HTML files** to use the new storage:
   ```html
   <!-- Replace this -->
   <script src="../assets/js/storage.js"></script>
   
   <!-- With this -->
   <script src="../assets/js/api-service.js"></script>
   <script src="../assets/js/storage-api.js"></script>
   ```

### CORS

The backend has CORS enabled, so your frontend (running on a different port) can make requests to it.

### Testing

You can test the API using curl or Postman:

```bash
# Get inventory
curl http://localhost:5000/api/inventory

# Create an order
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"customer":"Test Customer","itemId":"i1","qty":2}'
```

### Troubleshooting

1. **Port already in use:** Change the port in `app.py`:
   ```python
   app.run(debug=True, port=5001)  # Use port 5001 instead
   ```

2. **CORS issues:** Make sure `flask-cors` is installed and CORS is enabled in the app.

3. **Database errors:** Delete `inventory.db` and restart the app to recreate the database.
