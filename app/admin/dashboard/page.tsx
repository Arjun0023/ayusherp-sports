'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [stats, setStats] = useState({ products: 0, categories: 0 });
    const router = useRouter();

    useEffect(() => {
        // Check authentication
        const token = localStorage.getItem('adminToken');
        if (!token) {
            router.push('/admin');
            return;
        }
        setIsAuthenticated(true);
        fetchStats();
    }, [router]);

    const fetchStats = async () => {
        try {
            const [productsRes, categoriesRes] = await Promise.all([
                fetch('/api/products'),
                fetch('/api/categories')
            ]);

            const products = await productsRes.json();
            const categories = await categoriesRes.json();

            setStats({
                products: products.length,
                categories: categories.length
            });
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        router.push('/admin');
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-off-white">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-red border-t-transparent mb-4"></div>
                    <p className="text-text-secondary">Verifying authentication...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-off-white">
            {/* Header */}
            <header className="bg-black text-white py-6 border-b-4 border-primary-red sticky top-0 z-50 shadow-lg">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h1 className="text-2xl md:text-3xl font-bold">
                            ADMIN <span className="text-primary-red">DASHBOARD</span>
                        </h1>
                        <button
                            onClick={handleLogout}
                            className="bg-primary-red text-white px-6 py-2 font-bold text-sm uppercase hover:bg-primary-dark-red transition-colors shadow-lg"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 md:py-12">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white p-6 md:p-8 shadow-lg border-l-4 border-primary-red hover:shadow-xl transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-text-secondary text-xs md:text-sm font-bold uppercase tracking-wide">
                                Total Products
                            </h3>
                            <svg className="w-8 h-8 text-primary-red/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                        </div>
                        <p className="text-4xl md:text-5xl font-bold text-primary-red">{stats.products}</p>
                    </div>

                    <div className="bg-white p-6 md:p-8 shadow-lg border-l-4 border-primary-red hover:shadow-xl transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-text-secondary text-xs md:text-sm font-bold uppercase tracking-wide">
                                Total Categories
                            </h3>
                            <svg className="w-8 h-8 text-primary-red/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                        </div>
                        <p className="text-4xl md:text-5xl font-bold text-primary-red">{stats.categories}</p>
                    </div>

                    <div className="bg-white p-6 md:p-8 shadow-lg border-l-4 border-black hover:shadow-xl transition-shadow sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-text-secondary text-xs md:text-sm font-bold uppercase tracking-wide">
                                Quick Actions
                            </h3>
                            <svg className="w-8 h-8 text-black/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <p className="text-text-primary text-sm mt-4">Manage your store efficiently</p>
                    </div>
                </div>

                {/* Management Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {/* Manage Products */}
                    <Link href="/admin/products" className="block">
                        <div className="bg-white p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-light-gray hover:border-primary-red cursor-pointer group h-full">
                            <div className="flex items-start justify-between mb-4">
                                <h2 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-primary-red transition-colors uppercase">
                                    Manage Products
                                </h2>
                                <svg className="w-10 h-10 md:w-12 md:h-12 text-primary-red shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            </div>
                            <p className="text-text-secondary mb-6 leading-relaxed">
                                Add, edit, or delete products from your catalog. Manage pricing, descriptions, and categories.
                            </p>
                            <div className="flex items-center text-primary-red font-bold uppercase text-sm group-hover:translate-x-2 transition-transform">
                                <span>Manage Products</span>
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    </Link>

                    {/* Manage Categories */}
                    <Link href="/admin/categories" className="block">
                        <div className="bg-white p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-light-gray hover:border-primary-red cursor-pointer group h-full">
                            <div className="flex items-start justify-between mb-4">
                                <h2 className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-primary-red transition-colors uppercase">
                                    Manage Categories
                                </h2>
                                <svg className="w-10 h-10 md:w-12 md:h-12 text-primary-red shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                </svg>
                            </div>
                            <p className="text-text-secondary mb-6 leading-relaxed">
                                Organize your products with custom categories. Add icons and descriptions for better navigation.
                            </p>
                            <div className="flex items-center text-primary-red font-bold uppercase text-sm group-hover:translate-x-2 transition-transform">
                                <span>Manage Categories</span>
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Quick Links */}
                <div className="bg-white p-6 md:p-8 shadow-lg border-t-4 border-primary-red">
                    <h3 className="text-lg md:text-xl font-bold text-text-primary mb-6 uppercase flex items-center">
                        <svg className="w-6 h-6 mr-3 text-primary-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        Quick Links
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        <Link href="/" className="flex items-center text-primary-red hover:text-primary-dark-red font-semibold transition-colors group">
                            <svg className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            View Website
                        </Link>
                        <Link href="/shop" className="flex items-center text-primary-red hover:text-primary-dark-red font-semibold transition-colors group">
                            <svg className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            View Shop Page
                        </Link>
                        <Link href="/admin/products" className="flex items-center text-primary-red hover:text-primary-dark-red font-semibold transition-colors group">
                            <svg className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                            Add New Product
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
