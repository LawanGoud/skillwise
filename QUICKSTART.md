# 🚀 Quick Start Guide

Get your Inventory Management System up and running in minutes!

## ⚡ Fast Setup (Recommended)

### 1. Install Dependencies for Both Projects

```bash
# From the root directory
cd backend
npm install

cd ../frontend
npm install
```

### 2. Start the Backend Server

```bash
# In one terminal
cd backend
npm run dev
```

You should see:
```
Server is running on port 5000
Connected to SQLite database
Products table ready
Inventory history table ready
```

### 3. Start the Frontend (New Terminal)

```bash
# In another terminal
cd frontend
npm start
```

The app will automatically open in your browser at `http://localhost:3000`

## 🎯 What You Can Do Now

### 1. Add Your First Product
- Click the **"➕ Add New Product"** button
- Fill in the product details
- Click **"✓ Add Product"**

### 2. Import Sample Data
- Use the provided `sample-products.csv` file
- Click **"📥 Import CSV"**
- Select the CSV file
- See the import summary

### 3. Manage Products
- **Edit**: Click the ✏️ icon to edit inline
- **Delete**: Click the 🗑️ icon to delete
- **View History**: Click the 📊 icon to see stock changes

### 4. Search & Filter
- Use the search bar to find products by name
- Use the category dropdown to filter by category

### 5. Export Data
- Click **"📤 Export CSV"** to download all products

## 📁 Project Structure

```
inventory-management-app/
├── backend/          # Node.js/Express API
├── frontend/         # React application
└── sample-products.csv  # Sample data for testing
```

## 🔧 Configuration

### Backend (.env)
Located at: `backend/.env`
```env
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
Located at: `frontend/.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🧪 Testing the API

You can test the API endpoints using tools like Postman or curl:

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Create a Product
```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Product",
    "unit": "pcs",
    "category": "Test",
    "brand": "Test Brand",
    "stock": 100
  }'
```

## 📊 Using the Sample CSV

The `sample-products.csv` file contains 10 sample products:
- Electronics (Laptop, Mouse, Keyboard, etc.)
- Furniture (Chair, Desk Lamp, Monitor Stand)
- Stationery (Notebook, Printer Paper)
- Kitchen (Water Bottle)

To import:
1. Click "📥 Import CSV"
2. Select `sample-products.csv`
3. See the import results

## 🎨 Features Overview

### ✅ Implemented Features
- Full CRUD operations
- Inline editing
- Search by name
- Filter by category
- CSV import/export
- Inventory history tracking
- Duplicate detection
- Responsive design
- Real-time updates
- Stock status indicators

### 🎯 Bonus Features
- Pagination support (backend)
- Sorting support (backend)
- Premium UI with gradients
- Smooth animations
- Timeline history view

## 🐛 Troubleshooting

### Backend won't start
- **Check if port 5000 is available**
  ```bash
  netstat -ano | findstr :5000
  ```
- **Kill the process if needed** (Windows)
  ```bash
  taskkill /PID <process_id> /F
  ```

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check `REACT_APP_API_URL` in `frontend/.env`
- Clear browser cache and reload

### Database issues
- Delete `inventory.db` file and restart backend
- Database will be recreated automatically

### Import not working
- Ensure CSV file has correct format
- Check CSV file has headers: `name,unit,category,brand,stock,image`
- Name field is required

## 📱 Mobile Testing

The app is fully responsive! Test on:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

## 🎓 Learning Resources

### Technologies Used
- **React**: https://react.dev/
- **Express**: https://expressjs.com/
- **SQLite**: https://www.sqlite.org/
- **Axios**: https://axios-http.com/

## 📝 Next Steps

1. **Explore the Code**
   - Check out the component structure
   - Review the API endpoints
   - Understand the database schema

2. **Customize**
   - Modify the color scheme in `index.css`
   - Add new product fields
   - Implement additional features

3. **Deploy**
   - Follow the `DEPLOYMENT.md` guide
   - Deploy to Render (backend)
   - Deploy to Netlify (frontend)

## 💡 Tips

- **Keyboard Shortcuts**: Use Tab to navigate forms quickly
- **Inline Editing**: Double-click to edit, click Save to confirm
- **Bulk Operations**: Use CSV import for adding multiple products
- **History Tracking**: All stock changes are automatically logged

## 🎉 You're All Set!

Start managing your inventory with style! 🚀

---

**Need Help?** Check the main README.md for detailed documentation.
