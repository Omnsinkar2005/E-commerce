import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await loginUser(form);
      login(res.data);
      navigate(res.data.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="min-h-screen bg-amazon-light flex flex-col items-center justify-center px-4">
      <Link to="/" className="text-2xl font-bold text-amazon-dark mb-6">
        🛒 <span className="text-amazon-orange">Shop</span>
      </Link>

      <div className="bg-white border border-gray-300 rounded-lg p-8 w-full max-w-sm">
        <h1 className="text-2xl font-semibold mb-5">Sign in</h1>

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 text-sm rounded px-3 py-2 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amazon-yellow"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amazon-yellow"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark font-semibold py-2 rounded transition-colors"
          >
            Sign in
          </button>
        </form>

        <p className="text-xs text-gray-500 mt-4 text-center">
          By signing in you agree to our conditions of use.
        </p>

        <hr className="my-5 border-gray-200" />

        <p className="text-sm text-center">
          New customer?{' '}
          <Link to="/register" className="text-blue-600 hover:underline font-medium">
            Create your account
          </Link>
        </p>
      </div>
    </div>
  );
}
