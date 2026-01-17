'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await response.json();

            if (data.success) {
                // Store token in localStorage
                localStorage.setItem('adminToken', data.token);
                router.push('/admin/dashboard');
            } else {
                setError(data.message || 'Invalid credentials');
            }
        } catch (err) {
            setError('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-off-white px-4 py-8">
            <div className="bg-white shadow-2xl border-2 border-light-gray max-w-md w-full">
                {/* Header Section */}
                <div className="bg-black text-white p-8 text-center border-b-4 border-primary-red">
                    <h1 className="text-3xl font-bold mb-2">
                        AYUSH <span className="text-primary-red">ENTERPRISES</span>
                    </h1>
                    <p className="text-white/70 uppercase tracking-wider text-sm font-semibold">
                        Admin Portal
                    </p>
                </div>

                {/* Form Section */}
                <div className="p-8">
                    {/* Error Message */}
                    {error && (
                        <div className="bg-primary-red/10 border-l-4 border-primary-red text-primary-red px-4 py-3 mb-6">
                            <p className="text-sm font-semibold">{error}</p>
                        </div>
                    )}

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="username"
                                className="block text-sm font-bold text-text-primary mb-3 uppercase tracking-wide"
                            >
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red focus:outline-none transition-colors text-text-primary font-medium"
                                placeholder="Enter username"
                                required
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-bold text-text-primary mb-3 uppercase tracking-wide"
                            >
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border-2 border-light-gray focus:border-primary-red focus:outline-none transition-colors text-text-primary font-medium"
                                placeholder="Enter password"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn btn-primary mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    LOGGING IN...
                                </span>
                            ) : (
                                'LOGIN'
                            )}
                        </button>
                    </form>

                    {/* Demo Credentials Info */}
                    <div className="mt-8 p-4 bg-light-gray border-l-4 border-black">
                        <p className="text-xs text-text-secondary">
                            <strong className="block mb-2 text-text-primary uppercase tracking-wide">Demo Credentials:</strong>
                            <span className="block">Username: <strong className="text-primary-red">admin</strong></span>
                            <span className="block">Password: <strong className="text-primary-red">admin123</strong></span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
