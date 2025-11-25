# 📦 Inventory Management System

A full-stack inventory management application built with **React** (frontend) and **Node.js/Express** (backend) with **SQLite** database.

## 🌟 Features

### Core Features
- ✅ **Product Management**: Full CRUD operations (Create, Read, Update, Delete)
- ✅ **Inline Editing**: Edit products directly in the table
- ✅ **Search & Filter**: Search by name and filter by category
- ✅ **Stock Status**: Visual indicators for stock availability
- ✅ **Import/Export**: CSV import/export functionality
- ✅ **Inventory History**: Track all stock changes with timeline view
- ✅ **Duplicate Detection**: Automatic duplicate handling during import
- ✅ **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Bonus Features
- ✅ **Pagination & Sorting**: Backend support for pagination and sorting
- ✅ **Premium UI/UX**: Modern gradient design with smooth animations
- ✅ **Real-time Updates**: Instant UI updates after operations

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database
- **Multer** - File upload handling
- **CSV-Parser** - CSV file processing
- **Express-Validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment configuration

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **React Router DOM** - Routing (ready for multi-page expansion)
- **Modern CSS** - Custom styling with gradients and animations

## 📁 Project Structure

```
inventory-management-app/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   └── productController.js # Business logic
│   ├── routes/
│   │   └── productRoutes.js     # API routes
│   ├── uploads/                 # File uploads directory
│   ├── .env                     # Environment variables
│   ├── .gitignore
│   ├── server.js                # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductTable.js      # Product table with inline editing
│   │   │   ├── HistorySidebar.js    # Inventory history sidebar
│   │   │   └── AddProductModal.js   # Add product modal
│   │   ├── services/
│   │   │   └── api.js               # API service layer
│   │   ├── App.js                   # Main application
│   │   └── index.css                # Global styles
│   ├── .env                     # Environment variables
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd inventory-management-app
```

2. **Setup Backend**
```bash
cd backend
npm install
```

3. **Setup Frontend**
```bash
cd ../frontend
npm install
```

### Running the Application

1. **Start the Backend Server**
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

2. **Start the Frontend (in a new terminal)**
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products (supports pagination, sorting, filtering)
  - Query params: `page`, `limit`, `sort`, `order`, `category`
- `GET /api/products/search?name={query}` - Search products by name
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Import/Export
- `POST /api/products/import` - Import products from CSV
- `GET /api/products/export/csv` - Export products to CSV

### History
- `GET /api/products/:id/history` - Get inventory history for a product

## 📊 Database Schema

### Products Table
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT UNIQUE NOT NULL,
  unit TEXT,
  category TEXT,
  brand TEXT,
  stock INTEGER NOT NULL DEFAULT 0,
  status TEXT,
  image TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
)
```

### Inventory History Table
```sql
CREATE TABLE inventory_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  old_quantity INTEGER,
  new_quantity INTEGER,
  change_date TEXT DEFAULT CURRENT_TIMESTAMP,
  user_info TEXT,
  FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE
)
```

## 📥 CSV Import Format

Your CSV file should have the following columns:
```csv
name,unit,category,brand,stock,image
Product Name,kg,Electronics,Brand Name,100,https://example.com/image.jpg
```

**Note**: 
- `name` is required
- Duplicate names will be skipped
- `stock` defaults to 0 if not provided

## 🎨 Features Showcase

### 1. Product Management
- Add new products with detailed information
- Edit products inline without page reload
- Delete products with confirmation
- View real-time stock status

### 2. Search & Filter
- Instant search by product name
- Filter by category
- Combined search and filter support

### 3. Import/Export
- Bulk import products via CSV
- Export all products to CSV
- Duplicate detection during import
- Detailed import summary

### 4. Inventory History
- Track all stock changes
- Timeline view with visual indicators
- Shows old vs new quantities
- Timestamps for all changes

## 🔧 Configuration

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚢 Deployment

### Backend Deployment (Render/Railway/Heroku)
1. Push code to GitHub
2. Connect repository to hosting service
3. Set environment variables
4. Deploy

### Frontend Deployment (Netlify/Vercel)
1. Build the production bundle: `npm run build`
2. Deploy the `build` folder
3. Update `REACT_APP_API_URL` to production backend URL

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📝 Future Enhancements

- [ ] User authentication (JWT)
- [ ] Role-based access control
- [ ] Advanced analytics dashboard
- [ ] Barcode scanning
- [ ] Low stock alerts
- [ ] Multi-warehouse support
- [ ] Product images upload
- [ ] Export to PDF
- [ ] Advanced filtering options

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Your Name

## 🙏 Acknowledgments

- Built as part of the Skillwise Assignment
- Inspired by modern inventory management systems
- UI/UX inspired by contemporary web design trends

---

**Happy Coding! 🚀**
