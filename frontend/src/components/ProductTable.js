import React, { useState } from 'react';

const ProductTable = ({ products, onUpdate, onDelete, onViewHistory, loading }) => {
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    const handleEdit = (product) => {
        setEditingId(product.id);
        setEditForm({ ...product });
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditForm({});
    };

    const handleSave = async () => {
        try {
            await onUpdate(editingId, editForm);
            setEditingId(null);
            setEditForm({});
        } catch (error) {
            console.error('Error updating product:', error);
        }
    };

    const handleChange = (field, value) => {
        setEditForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!products || products.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <h3 className="empty-state-title">No Products Found</h3>
                <p className="empty-state-text">Start by adding your first product or importing from CSV</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <div className="table-wrapper">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Unit</th>
                            <th>Category</th>
                            <th>Brand</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>
                                    {editingId === product.id ? (
                                        <input
                                            type="text"
                                            className="input"
                                            value={editForm.name || ''}
                                            onChange={(e) => handleChange('name', e.target.value)}
                                        />
                                    ) : (
                                        <strong>{product.name}</strong>
                                    )}
                                </td>
                                <td>
                                    {editingId === product.id ? (
                                        <input
                                            type="text"
                                            className="input"
                                            value={editForm.unit || ''}
                                            onChange={(e) => handleChange('unit', e.target.value)}
                                        />
                                    ) : (
                                        product.unit || '-'
                                    )}
                                </td>
                                <td>
                                    {editingId === product.id ? (
                                        <input
                                            type="text"
                                            className="input"
                                            value={editForm.category || ''}
                                            onChange={(e) => handleChange('category', e.target.value)}
                                        />
                                    ) : (
                                        product.category || '-'
                                    )}
                                </td>
                                <td>
                                    {editingId === product.id ? (
                                        <input
                                            type="text"
                                            className="input"
                                            value={editForm.brand || ''}
                                            onChange={(e) => handleChange('brand', e.target.value)}
                                        />
                                    ) : (
                                        product.brand || '-'
                                    )}
                                </td>
                                <td>
                                    {editingId === product.id ? (
                                        <input
                                            type="number"
                                            className="input"
                                            value={editForm.stock || 0}
                                            onChange={(e) => handleChange('stock', parseInt(e.target.value) || 0)}
                                            min="0"
                                        />
                                    ) : (
                                        <strong>{product.stock}</strong>
                                    )}
                                </td>
                                <td>
                                    <span className={`status-badge ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                                        <span className="status-dot"></span>
                                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        {editingId === product.id ? (
                                            <>
                                                <button
                                                    className="btn btn-success btn-sm"
                                                    onClick={handleSave}
                                                    title="Save"
                                                >
                                                    ✓ Save
                                                </button>
                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={handleCancel}
                                                    title="Cancel"
                                                >
                                                    ✕ Cancel
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button
                                                    className="icon-btn edit"
                                                    onClick={() => handleEdit(product)}
                                                    title="Edit"
                                                >
                                                    ✏️
                                                </button>
                                                <button
                                                    className="icon-btn history"
                                                    onClick={() => onViewHistory(product)}
                                                    title="View History"
                                                >
                                                    📊
                                                </button>
                                                <button
                                                    className="icon-btn delete"
                                                    onClick={() => {
                                                        if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
                                                            onDelete(product.id);
                                                        }
                                                    }}
                                                    title="Delete"
                                                >
                                                    🗑️
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductTable;
