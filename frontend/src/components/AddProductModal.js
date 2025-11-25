import React, { useState } from 'react';

const AddProductModal = ({ isOpen, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        name: '',
        unit: '',
        category: '',
        brand: '',
        stock: 0,
        image: ''
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            alert('Product name is required');
            return;
        }

        try {
            await onAdd(formData);
            // Reset form
            setFormData({
                name: '',
                unit: '',
                category: '',
                brand: '',
                stock: 0,
                image: ''
            });
            onClose();
        } catch (error) {
            console.error('Error adding product:', error);
            alert(error.response?.data?.error || 'Failed to add product');
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="overlay active" onClick={onClose}></div>
            <div style={{
                position: 'fixed',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'var(--bg-primary)',
                padding: '2rem',
                borderRadius: 'var(--border-radius-lg)',
                boxShadow: 'var(--shadow-xl)',
                zIndex: 1001,
                width: '90%',
                maxWidth: '500px',
                maxHeight: '90vh',
                overflowY: 'auto'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        ➕ Add New Product
                    </h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                            Product Name *
                        </label>
                        <input
                            type="text"
                            className="input"
                            value={formData.name}
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="Enter product name"
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                                Unit
                            </label>
                            <input
                                type="text"
                                className="input"
                                value={formData.unit}
                                onChange={(e) => handleChange('unit', e.target.value)}
                                placeholder="e.g., kg, pcs"
                            />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                                Stock Quantity
                            </label>
                            <input
                                type="number"
                                className="input"
                                value={formData.stock}
                                onChange={(e) => handleChange('stock', parseInt(e.target.value) || 0)}
                                min="0"
                                placeholder="0"
                            />
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                            Category
                        </label>
                        <input
                            type="text"
                            className="input"
                            value={formData.category}
                            onChange={(e) => handleChange('category', e.target.value)}
                            placeholder="Enter category"
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                            Brand
                        </label>
                        <input
                            type="text"
                            className="input"
                            value={formData.brand}
                            onChange={(e) => handleChange('brand', e.target.value)}
                            placeholder="Enter brand name"
                        />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                            Image URL
                        </label>
                        <input
                            type="text"
                            className="input"
                            value={formData.image}
                            onChange={(e) => handleChange('image', e.target.value)}
                            placeholder="Enter image URL (optional)"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                            ✓ Add Product
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={onClose} style={{ flex: 1 }}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
};

export default AddProductModal;
