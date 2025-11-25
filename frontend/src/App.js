import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import ProductTable from './components/ProductTable';
import HistorySidebar from './components/HistorySidebar';
import AddProductModal from './components/AddProductModal';
import { productsAPI } from './services/api';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [alert, setAlert] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, searchQuery, selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await productsAPI.getAll();
      const productList = response.data.products || [];
      setProducts(productList);

      // Extract unique categories
      const uniqueCategories = [...new Set(productList.map(p => p.category).filter(Boolean))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error fetching products:', error);
      showAlert('Failed to fetch products', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = [...products];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  };

  const handleSearch = async (query) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleAddProduct = async (productData) => {
    try {
      await productsAPI.create(productData);
      showAlert('Product added successfully!', 'success');
      fetchProducts();
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  };

  const handleUpdateProduct = async (id, productData) => {
    try {
      await productsAPI.update(id, productData);
      showAlert('Product updated successfully!', 'success');
      fetchProducts();
    } catch (error) {
      console.error('Error updating product:', error);
      showAlert(error.response?.data?.error || 'Failed to update product', 'error');
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await productsAPI.delete(id);
      showAlert('Product deleted successfully!', 'success');
      fetchProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      showAlert('Failed to delete product', 'error');
    }
  };

  const handleViewHistory = (product) => {
    setSelectedProduct(product);
    setIsSidebarOpen(true);
  };

  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.csv')) {
      showAlert('Please select a CSV file', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await productsAPI.import(file);
      const { added, skipped, duplicates } = response.data;

      let message = `Import completed! Added: ${added}, Skipped: ${skipped}`;
      if (duplicates && duplicates.length > 0) {
        message += `\nDuplicates: ${duplicates.map(d => d.name).join(', ')}`;
      }

      showAlert(message, 'success');
      fetchProducts();
    } catch (error) {
      console.error('Error importing products:', error);
      showAlert(error.response?.data?.error || 'Failed to import products', 'error');
    } finally {
      setLoading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleExport = async () => {
    try {
      const response = await productsAPI.export();

      // Create a download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `products_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      showAlert('Products exported successfully!', 'success');
    } catch (error) {
      console.error('Error exporting products:', error);
      showAlert('Failed to export products', 'error');
    }
  };

  const showAlert = (message, type = 'success') => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 5000);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">📦 Inventory Management System</h1>
        </div>
      </header>

      <main className="container">
        {alert && (
          <div className={`alert alert-${alert.type}`}>
            <span>{alert.type === 'success' ? '✓' : '⚠'}</span>
            <span style={{ whiteSpace: 'pre-line' }}>{alert.message}</span>
          </div>
        )}

        <div className="toolbar">
          <div className="toolbar-left">
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>

            <div className="select-container">
              <select
                className="select"
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              <span className="select-icon">▼</span>
            </div>

            <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
              ➕ Add New Product
            </button>
          </div>

          <div className="toolbar-right">
            <div className="file-input-wrapper">
              <input
                ref={fileInputRef}
                type="file"
                className="file-input"
                accept=".csv"
                onChange={handleImport}
                id="csv-upload"
              />
              <label htmlFor="csv-upload" className="file-input-label">
                📥 Import CSV
              </label>
            </div>

            <button className="btn btn-success" onClick={handleExport}>
              📤 Export CSV
            </button>
          </div>
        </div>

        <ProductTable
          products={filteredProducts}
          onUpdate={handleUpdateProduct}
          onDelete={handleDeleteProduct}
          onViewHistory={handleViewHistory}
          loading={loading}
        />

        {filteredProducts.length > 0 && (
          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            background: 'var(--bg-primary)',
            borderRadius: 'var(--border-radius)',
            textAlign: 'center',
            color: 'var(--text-secondary)'
          }}>
            Showing {filteredProducts.length} of {products.length} products
          </div>
        )}
      </main>

      <HistorySidebar
        product={selectedProduct}
        isOpen={isSidebarOpen}
        onClose={() => {
          setIsSidebarOpen(false);
          setSelectedProduct(null);
        }}
      />

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProduct}
      />
    </div>
  );
}

export default App;
