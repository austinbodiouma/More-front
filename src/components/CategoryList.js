import React from 'react';


const categories = [
    { name: 'INDUSTRIES', icon: '🏭' },
    { name: 'Properties', icon: '🏠' },
    { name: 'Vehicles', icon: '🚗' },
    { name: 'Electronics', icon: '📱' },
    { name: 'Health & Beauty', icon: '💊' },
    { name: 'Home & Garden', icon: '🛋️' },
    { name: 'Services', icon: '🔧' },
    { name: 'Fashion', icon: '👗' },
    { name: 'Vetting Services', icon: '✅' },
    { name: 'Sports', icon: '⚽' },
];

const CategoryList = () => {
    return (
        <div className="category-section container">
            <h2 className="section-title">Explore by Category</h2>
            <div className="category-list">
                {categories.map((cat, index) => (
                    <div key={index} className="category-card">
                        <div className="category-icon">{cat.icon}</div>
                        <div className="category-name">{cat.name}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryList;
