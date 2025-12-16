import React from 'react';
import '../pages/Pages.css';

const PriceList = ({ items }) => {
    if (!items || items.length === 0) return null;

    return (
        <div className="price-list">
            {items.map((item, index) => (
                <div key={index} className="price-item">
                    <div className="price-header">
                        <span className="price-name">{item.name}</span>
                        <span className="price-amount">{item.price}</span>
                    </div>
                    {item.description && <p className="price-description">{item.description}</p>}
                </div>
            ))}
        </div>
    );
};

export default PriceList;
