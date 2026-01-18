import React from "react";
import AdCard from "./AdCard";


const ads = [
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 1,
        title: "Anas Viet Thobes",
        description: "High quality thobes and islamic wear.",
        location: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    {
        id: 2,
        title: "Modern Apartment",
        description: "Luxurious 3 bedroom apartment for rent.",
        location: "Westlands, Nairobi",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        featured: true,
    },
    // …rest of ads
];

const AdGrid = () => {
    return (
        <section className="ad-section">
              <h2 className="section-title">Trending Now</h2>
            <div className="container">
              
                <div className="ad-grid">
                    {ads.map(ad => (
                        <AdCard key={ad.id} ad={ad} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AdGrid;
