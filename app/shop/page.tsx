'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

interface Product {
    id: string;
    name: string;
    description: string;
    category: string;
    price: string;
    image: string;
    featured: boolean;
}

interface Category {
    id: string;
    name: string;
    slug: string;
    icon: string;
}

export default function ShopPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
        fetchProducts();
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory]);

    const fetchCategories = async () => {
        try {
            const response = await fetch('/api/categories');
            const data = await response.json();
            setCategories(data);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const url = selectedCategory === 'all'
                ? '/api/products'
                : `/api/products?category=${selectedCategory}`;
            const response = await fetch(url);
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCategoryName = (categoryId: string) => {
        const category = categories.find(c => c.id === categoryId);
        return category ? category.name : categoryId;
    };

    return (
        <div className="min-h-screen bg-off-white">
            <Navbar />

            {/* Page Header */}
            <section className="pt-32 pb-12 bg-white">
                <div className="container">
                    <div className="text-center">
                        {/* Badge */}
                        <div className="inline-flex items-center px-6 py-2 bg-primary-red mb-6">
                            <span className="text-white text-sm font-bold tracking-wide uppercase">
                                OUR PRODUCTS
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-text-primary mb-4">
                            PREMIUM <span className="text-gradient">GYM EQUIPMENT</span>
                        </h1>

                        {/* Description */}
                        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                            Discover our wide range of professional gym equipment designed to meet all your fitness needs
                        </p>
                    </div>
                </div>
            </section>

            {/* Category Filter Tabs */}
            <section className="py-8 bg-white border-b border-light-gray">
                <div className="container">
                    <div className="flex flex-wrap justify-center gap-3">
                        {/* All Tab */}
                        <button
                            onClick={() => setSelectedCategory('all')}
                            className={`px-6 py-2 font-bold text-sm uppercase tracking-wide transition-all duration-300 ${selectedCategory === 'all'
                                    ? 'bg-primary-red text-white'
                                    : 'bg-white text-text-primary border-2 border-light-gray hover:border-primary-red'
                                }`}
                        >
                            All
                        </button>

                        {/* Category Tabs */}
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-6 py-2 font-bold text-sm uppercase tracking-wide transition-all duration-300 ${selectedCategory === category.id
                                        ? 'bg-primary-red text-white'
                                        : 'bg-white text-text-primary border-2 border-light-gray hover:border-primary-red'
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <div className="text-center py-20">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-red border-t-transparent"></div>
                            <p className="mt-4 text-text-secondary">Loading products...</p>
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-text-secondary text-lg">No products found in this category.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    name={product.name}
                                    description={product.description}
                                    category={product.category}
                                    categoryName={getCategoryName(product.category)}
                                    price={product.price}
                                    image={product.image}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
}
