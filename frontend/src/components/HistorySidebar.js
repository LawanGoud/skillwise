import React, { useEffect, useState } from 'react';
import { productsAPI } from '../services/api';

const HistorySidebar = ({ product, isOpen, onClose }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (product && isOpen) {
            fetchHistory();
        }
    }, [product, isOpen]);

    const fetchHistory = async () => {
        if (!product) return;

        setLoading(true);
        try {
            const response = await productsAPI.getHistory(product.id);
            setHistory(response.data.history || []);
        } catch (error) {
            console.error('Error fetching history:', error);
            setHistory([]);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <>
            <div className={`overlay ${isOpen ? 'active' : ''}`} onClick={onClose}></div>
            <div className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-header">
                    <h2 className="sidebar-title">
                        📊 Inventory History
                    </h2>
                    <button className="close-btn" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div className="sidebar-content">
                    {product && (
                        <div style={{ marginBottom: '2rem', padding: '1.5rem', background: 'var(--bg-secondary)', borderRadius: 'var(--border-radius)' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                                {product.name}
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                Current Stock: <strong>{product.stock}</strong>
                            </p>
                            {product.category && (
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                    Category: <strong>{product.category}</strong>
                                </p>
                            )}
                        </div>
                    )}

                    {loading ? (
                        <div className="loading">
                            <div className="spinner"></div>
                        </div>
                    ) : history.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-state-icon">📝</div>
                            <h3 className="empty-state-title">No History Yet</h3>
                            <p className="empty-state-text">
                                Inventory changes will appear here
                            </p>
                        </div>
                    ) : (
                        <div className="history-timeline">
                            {history.map((item, index) => (
                                <div key={item.id || index} className="history-item">
                                    <div className="history-date">
                                        {formatDate(item.change_date)}
                                    </div>
                                    <div className="history-change">
                                        <div className="quantity-change">
                                            <span className="quantity-old">{item.old_quantity}</span>
                                            <span>→</span>
                                            <span className="quantity-new">{item.new_quantity}</span>
                                        </div>
                                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                                            {item.new_quantity > item.old_quantity ? (
                                                <span style={{ color: 'var(--success-color)' }}>
                                                    +{item.new_quantity - item.old_quantity} units
                                                </span>
                                            ) : (
                                                <span style={{ color: 'var(--danger-color)' }}>
                                                    {item.new_quantity - item.old_quantity} units
                                                </span>
                                            )}
                                        </span>
                                    </div>
                                    {item.user_info && (
                                        <div style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                                            By: {item.user_info}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default HistorySidebar;
