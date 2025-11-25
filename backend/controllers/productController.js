const db = require('../config/database');
const { validationResult } = require('express-validator');
const fs = require('fs');
const csv = require('csv-parser');
const path = require('path');

// Get all products with optional pagination and sorting
exports.getAllProducts = (req, res) => {
    const { page, limit, sort = 'id', order = 'ASC', category } = req.query;

    let query = 'SELECT * FROM products';
    let params = [];

    // Add category filter if provided
    if (category) {
        query += ' WHERE category = ?';
        params.push(category);
    }

    // Add sorting
    const validSortFields = ['id', 'name', 'stock', 'category', 'brand'];
    const validOrders = ['ASC', 'DESC'];
    const sortField = validSortFields.includes(sort) ? sort : 'id';
    const sortOrder = validOrders.includes(order.toUpperCase()) ? order.toUpperCase() : 'ASC';

    query += ` ORDER BY ${sortField} ${sortOrder}`;

    // Add pagination if provided
    if (page && limit) {
        const offset = (parseInt(page) - 1) * parseInt(limit);
        query += ' LIMIT ? OFFSET ?';
        params.push(parseInt(limit), offset);
    }

    db.all(query, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // Get total count for pagination
        let countQuery = 'SELECT COUNT(*) as total FROM products';
        let countParams = [];

        if (category) {
            countQuery += ' WHERE category = ?';
            countParams.push(category);
        }

        db.get(countQuery, countParams, (err, countResult) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.json({
                products: rows,
                total: countResult.total,
                page: page ? parseInt(page) : null,
                limit: limit ? parseInt(limit) : null
            });
        });
    });
};

// Search products by name
exports.searchProducts = (req, res) => {
    const { name } = req.query;

    if (!name) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    const query = 'SELECT * FROM products WHERE name LIKE ? ORDER BY name';
    const searchTerm = `%${name}%`;

    db.all(query, [searchTerm], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ products: rows });
    });
};

// Get product by ID
exports.getProductById = (req, res) => {
    const { id } = req.params;

    db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(row);
    });
};

// Create new product
exports.createProduct = (req, res) => {
    const { name, unit, category, brand, stock = 0, image } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Product name is required' });
    }

    const status = stock > 0 ? 'In Stock' : 'Out of Stock';

    const query = `INSERT INTO products (name, unit, category, brand, stock, status, image) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    db.run(query, [name, unit, category, brand, stock, status, image], function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ error: 'Product with this name already exists' });
            }
            return res.status(500).json({ error: err.message });
        }

        // Get the created product
        db.get('SELECT * FROM products WHERE id = ?', [this.lastID], (err, row) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json(row);
        });
    });
};

// Update product
exports.updateProduct = (req, res) => {
    const { id } = req.params;
    const { name, unit, category, brand, stock, image } = req.body;

    // First, get the current product data
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        // Prepare update data
        const updatedName = name !== undefined ? name : product.name;
        const updatedUnit = unit !== undefined ? unit : product.unit;
        const updatedCategory = category !== undefined ? category : product.category;
        const updatedBrand = brand !== undefined ? brand : product.brand;
        const updatedStock = stock !== undefined ? parseInt(stock) : product.stock;
        const updatedImage = image !== undefined ? image : product.image;
        const updatedStatus = updatedStock > 0 ? 'In Stock' : 'Out of Stock';

        // Update the product
        const updateQuery = `UPDATE products 
                        SET name = ?, unit = ?, category = ?, brand = ?, 
                            stock = ?, status = ?, image = ?, updated_at = CURRENT_TIMESTAMP
                        WHERE id = ?`;

        db.run(updateQuery, [updatedName, updatedUnit, updatedCategory, updatedBrand,
            updatedStock, updatedStatus, updatedImage, id], function (err) {
                if (err) {
                    if (err.message.includes('UNIQUE constraint failed')) {
                        return res.status(400).json({ error: 'Product with this name already exists' });
                    }
                    return res.status(500).json({ error: err.message });
                }

                // Track inventory history if stock changed
                if (stock !== undefined && product.stock !== updatedStock) {
                    const historyQuery = `INSERT INTO inventory_history 
                             (product_id, old_quantity, new_quantity, change_date, user_info) 
                             VALUES (?, ?, ?, ?, ?)`;

                    db.run(historyQuery, [id, product.stock, updatedStock, new Date().toISOString(), 'System'], (err) => {
                        if (err) {
                            console.error('Error logging inventory history:', err.message);
                        }
                    });
                }

                // Return updated product
                db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
                    if (err) {
                        return res.status(500).json({ error: err.message });
                    }
                    res.json(row);
                });
            });
    });
};

// Delete product
exports.deleteProduct = (req, res) => {
    const { id } = req.params;

    db.run('DELETE FROM products WHERE id = ?', [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json({ message: 'Product deleted successfully', id: parseInt(id) });
    });
};

// Import products from CSV
exports.importProducts = (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const results = [];
    const filePath = req.file.path;
    let addedCount = 0;
    let skippedCount = 0;
    const duplicates = [];

    fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => {
            results.push(data);
        })
        .on('end', () => {
            // Process each row
            let processed = 0;

            if (results.length === 0) {
                fs.unlinkSync(filePath); // Clean up uploaded file
                return res.status(400).json({ error: 'CSV file is empty' });
            }

            results.forEach((row, index) => {
                const { name, unit, category, brand, stock = 0, image } = row;

                if (!name) {
                    processed++;
                    skippedCount++;
                    if (processed === results.length) {
                        sendResponse();
                    }
                    return;
                }

                // Check for duplicate
                db.get('SELECT id FROM products WHERE name = ?', [name], (err, existingProduct) => {
                    if (err) {
                        console.error('Error checking duplicate:', err.message);
                        processed++;
                        skippedCount++;
                    } else if (existingProduct) {
                        // Product already exists
                        duplicates.push({ name, reason: 'Already exists' });
                        processed++;
                        skippedCount++;
                    } else {
                        // Insert new product
                        const status = parseInt(stock) > 0 ? 'In Stock' : 'Out of Stock';
                        const insertQuery = `INSERT INTO products (name, unit, category, brand, stock, status, image) 
                                VALUES (?, ?, ?, ?, ?, ?, ?)`;

                        db.run(insertQuery, [name, unit, category, brand, parseInt(stock) || 0, status, image], function (err) {
                            if (err) {
                                console.error('Error inserting product:', err.message);
                                skippedCount++;
                            } else {
                                addedCount++;
                            }
                            processed++;

                            if (processed === results.length) {
                                sendResponse();
                            }
                        });
                    }

                    if (processed === results.length) {
                        sendResponse();
                    }
                });
            });

            function sendResponse() {
                // Clean up uploaded file
                fs.unlinkSync(filePath);

                res.json({
                    message: 'Import completed',
                    added: addedCount,
                    skipped: skippedCount,
                    duplicates: duplicates,
                    total: results.length
                });
            }
        })
        .on('error', (err) => {
            fs.unlinkSync(filePath); // Clean up uploaded file
            res.status(500).json({ error: 'Error processing CSV file: ' + err.message });
        });
};

// Export products to CSV
exports.exportProducts = (req, res) => {
    db.all('SELECT * FROM products ORDER BY id', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        // Create CSV content
        const headers = ['id', 'name', 'unit', 'category', 'brand', 'stock', 'status', 'image'];
        let csvContent = headers.join(',') + '\n';

        rows.forEach(row => {
            const values = headers.map(header => {
                const value = row[header] || '';
                // Escape commas and quotes in values
                return typeof value === 'string' && (value.includes(',') || value.includes('"'))
                    ? `"${value.replace(/"/g, '""')}"`
                    : value;
            });
            csvContent += values.join(',') + '\n';
        });

        // Set headers for file download
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="products.csv"');
        res.status(200).send(csvContent);
    });
};

// Get product inventory history
exports.getProductHistory = (req, res) => {
    const { id } = req.params;

    const query = `SELECT * FROM inventory_history 
                 WHERE product_id = ? 
                 ORDER BY change_date DESC`;

    db.all(query, [id], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ history: rows });
    });
};
