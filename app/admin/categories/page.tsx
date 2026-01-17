'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Category {
    id: string;
    name: string;
    slug: string;
    icon: string;
    description: string;
}

export default function AdminCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        icon: '',
        description: ''
    });
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            router.push('/admin');
            return;
        }
        setIsAuthenticated(true);
        fetchCategories();
    }, [router]);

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
            const url = '/api/categories';
            const method = editingCategory ? 'PUT' : 'POST';
            const body = editingCategory
                ? { ...formData, id: editingCategory.id }
                : formData;

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            if (response.ok) {
                fetchCategories();
                setShowForm(false);
                setEditingCategory(null);
                setFormData({
                    name: '',
                    slug: '',
                    icon: '',
                    description: ''
                });
            }
        } catch (error) {
            console.error('Failed to save category:', error);
        }
    };

    const handleEdit = (category: Category) => {
        setEditingCategory(category);
        setFormData({
            name: category.name,
            slug: category.slug,
            icon: category.icon,
            description: category.description
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this category? This may affect existing products.')) return;

        try {
            const response = await fetch(`/api/categories?id=${id}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                fetchCategories();
            }
        } catch (error) {
            console.error('Failed to delete category:', error);
        }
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
                            MANAGE <span className="text-primary-red">CATEGORIES</span>
                        </h1>
                        <Link href="/admin/dashboard" className="bg-white text-black px-6 py-2 font-bold text-sm uppercase hover:bg-light-gray transition-colors shadow-lg">
                            ← Back to Dashboard
                        </Link>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 md:py-12">
                {/* Add Category Button */}
                <div className="mb-8">
                    <button
                        onClick={() => {
                            setShowForm(!showForm);
                            setEditingCategory(null);
                            setFormData({
                                name: '',
                                slug: '',
                                icon: '',
                                description: ''
                            });
                        }}
                        className="btn btn-primary"
                    >
                        {showForm ? 'CANCEL' : '+ ADD NEW CATEGORY'}
                    </button>
                </div>

                {/* Category Form */}
                {showForm && (
                    <div className="bg-white p-6 md:p-8 shadow-lg mb-8 border-l-4 border-primary-red">
                        <h2 className="text-2xl font-bold text-text-primary mb-6 uppercase">
                            {editingCategory ? 'Edit Category' : 'Add New Category'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                        Category Name *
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
                                        Slug *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.slug}
                                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                        placeholder="category-slug"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-text-primary mb-2 uppercase">
                                        Icon (Emoji) *
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.icon}
                                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red outline-none"
                                        placeholder="🏟️"
                                        required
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
                                    rows={3}
                                    required
                                />
                            </div>

                            <div className="flex gap-4">
                                <button type="submit" className="btn btn-primary">
                                    {editingCategory ? 'UPDATE CATEGORY' : 'ADD CATEGORY'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setEditingCategory(null);
                                    }}
                                    className="btn btn-secondary"
                                >
                                    CANCEL
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Categories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <div key={category.id} className="bg-white p-6 shadow-lg border-2 border-light-gray hover:border-primary-red transition-all duration-300">
                            <div className="text-5xl mb-4">{category.icon}</div>
                            <h3 className="text-xl font-bold text-text-primary mb-2 uppercase">{category.name}</h3>
                            <p className="text-text-secondary text-sm mb-4 line-clamp-2">{category.description}</p>
                            <div className="text-xs text-text-secondary mb-4">
                                <strong>Slug:</strong> {category.slug}
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleEdit(category)}
                                    className="flex-1 bg-primary-red text-white py-2 px-4 font-bold text-sm uppercase hover:bg-primary-dark-red transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(category.id)}
                                    className="flex-1 bg-black text-white py-2 px-4 font-bold text-sm uppercase hover:bg-dark-gray transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
