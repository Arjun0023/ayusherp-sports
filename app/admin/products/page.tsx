'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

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
}

export default function AdminProducts() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
        price: '',
        image: '',
        featured: false
    });
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            router.push('/admin');
            return;
        }
        setIsAuthenticated(true);
        fetchProducts();
        fetchCategories();
    }, [router]);

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('Failed to fetch products:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await fetch('/api/categories');
            const data = await response.json();
            setCategories(data);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const url = '/api/products';
            const method = editingProduct ? 'PUT' : 'POST';
            const body = editingProduct
                ? { ...formData, id: editingProduct.id }
                : formData;

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            if (response.ok) {
                fetchProducts();
                setShowForm(false);
                setEditingProduct(null);
                setFormData({
                    name: '',
                    description: '',
                    category: '',
                    price: '',
                    image: '',
                    featured: false
                });
            }
        } catch (error) {
            console.error('Failed to save product:', error);
        }
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            category: product.category,
            price: product.price,
            image: product.image,
            featured: product.featured
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const response = await fetch(`/api/products?id=${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                fetchProducts();
            }
        } catch (error) {
            console.error('Failed to delete product:', error);
        }
    };

    const getCategoryName = (categoryId: string) => {
        const category = categories.find(c => c.id === categoryId);
        return category ? category.name : categoryId;
    };

    if (!isAuthenticated) {
        return <div className="min-h-screen flex items-center justify-center bg-off-white">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-red border-t-transparent"></div>
        </div>;
    }

    return (
        <div className="min-h-screen bg-off-white">
            {/* Header */}
            <header className="bg-black text-white py-6 border-b-4 border-primary-red sticky top-0 z-50 shadow-lg">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h1 className="text-2xl md:text-3xl font-bold">
                            MANAGE <span className="text-primary-red">PRODUCTS</span>
                        </h1>
                        <Link href="/admin/dashboard" className="bg-white text-black px-6 py-2 font-bold text-sm uppercase hover:bg-light-gray transition-colors shadow-lg">
                            ← Back to Dashboard
                        </Link>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 md:py-12">
                {/* Add Product Button */}
                <div className="mb-8">
                    <button
                        onClick={() => {
                            setShowForm(!showForm);
                            setEditingProduct(null);
                            setFormData({
                                name: '',
                                description: '',
                                category: '',
                                price: '',
                                image: '',
                                featured: false
                            });
                        }}
                        className="btn btn-primary"
                    >
                        {showForm ? 'CANCEL' : '+ ADD NEW PRODUCT'}
                    </button>
                </div>

                {/* Product Form */}
                {showForm && (
                    <div className="bg-white p-6 md:p-8 shadow-lg mb-8 border-l-4 border-primary-red">
                        <h2 className="text-2xl font-bold text-text-primary mb-6 uppercase">
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                        Product Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                        Category *
                                    </label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                        required
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                        Price *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                        placeholder="₹1,50,000"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                        Image URL
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                        placeholder="/images/product.jpg"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                    Description *
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                    rows={4}
                                    required
                                />
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="featured"
                                    checked={formData.featured}
                                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                    className="w-5 h-5 text-primary-red border-2 border-light-gray focus:ring-primary-red"
                                />
                                <label htmlFor="featured" className="ml-3 text-sm font-bold text-text-primary uppercase">
                                    Featured Product
                                </label>
                            </div>

                            <div className="flex gap-4">
                                <button type="submit" className="btn btn-primary">
                                    {editingProduct ? 'UPDATE PRODUCT' : 'ADD PRODUCT'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingProduct(null);
                                    }}
                                    className="btn btn-secondary"
                                >
                                    CANCEL
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Products List */}
                <div className="bg-white shadow-lg border-l-4 border-primary-red">
                    <div className="p-6 border-b-2 border-light-gray">
                        <h2 className="text-xl font-bold text-text-primary uppercase">All Products ({products.length})</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-light-gray">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-bold text-text-primary uppercase">Name</th>
                                    <th className="px-6 py-4 text-left text-sm font-bold text-text-primary uppercase">Category</th>
                                    <th className="px-6 py-4 text-left text-sm font-bold text-text-primary uppercase">Price</th>
                                    <th className="px-6 py-4 text-left text-sm font-bold text-text-primary uppercase">Featured</th>
                                    <th className="px-6 py-4 text-right text-sm font-bold text-text-primary uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product.id} className="border-b border-light-gray hover:bg-off-white">
                                        <td className="px-6 py-4 text-text-primary font-semibold">{product.name}</td>
                                        <td className="px-6 py-4 text-text-secondary">{getCategoryName(product.category)}</td>
                                        <td className="px-6 py-4 text-primary-red font-bold">{product.price}</td>
                                        <td className="px-6 py-4">
                                            {product.featured ? (
                                                <span className="bg-primary-red text-white px-3 py-1 text-xs font-bold uppercase">Yes</span>
                                            ) : (
                                                <span className="bg-light-gray text-text-secondary px-3 py-1 text-xs font-bold uppercase">No</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className="text-primary-red hover:underline font-bold text-sm mr-4 uppercase"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="text-black hover:text-primary-red font-bold text-sm uppercase"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
