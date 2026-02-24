import React from 'react';

const CategorySection = () => {
    const categories = [
        {
            name: 'Necklaces',
            image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=2670&auto=format&fit=crop',
            link: '#collections'
        },
        {
            name: 'Rings',
            image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2670&auto=format&fit=crop',
            link: '#collections'
        },
        {
            name: 'Bracelets',
            image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2670&auto=format&fit=crop',
            link: '#collections'
        },
        {
            name: 'Earrings',
            image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2670&auto=format&fit=crop',
            link: '#collections'
        }
    ];

    return (
        <section className="categories-section">
            <div className="section-header">
                <span className="subtitle">Explore</span>
                <h2>Shop by Category</h2>
                <div className="line"></div>
            </div>
            <div className="categories-grid">
                {categories.map((category, index) => (
                    <a href={category.link} key={index} className="category-card">
                        <div className="category-img">
                            <img src={category.image} alt={category.name} />
                        </div>
                        <div className="category-overlay">
                            <h3>{category.name}</h3>
                            <span className="shop-link">Shop Now</span>
                        </div>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default CategorySection;
