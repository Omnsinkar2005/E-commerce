import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../api/auth';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await registerUser(form);
      navigate('/login');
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
        <h1 className="text-2xl font-semibold mb-5">Create account</h1>

        {error && (
          <div className="bg-red-50 border border-red-300 text-red-700 text-sm rounded px-3 py-2 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: 'username', type: 'text', label: 'Your name' },
            { name: 'email', type: 'email', label: 'Email' },
            { name: 'password', type: 'password', label: 'Password' },
          ].map(({ name, type, label }) => (
            <div key={name}>
              <label className="block text-sm font-semibold mb-1">{label}</label>
              <input
                name={name}
                type={type}
                value={form[name]}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amazon-yellow"
              />
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark font-semibold py-2 rounded transition-colors"
          >
            Create your account
          </button>
        </form>

        <hr className="my-5 border-gray-200" />

        <p className="text-sm text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
