import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const CATEGORIES = ['Electronics', 'Fashion', 'Books', 'Home & Kitchen', 'Sports', 'Toys', 'Beauty', 'Automotive'];

export default function Navbar() {
  const { user, logout }    = useAuth();
  const { cartCount }       = useCart();
  const navigate            = useNavigate();
  const [search, setSearch] = useState('');
  const [accountOpen, setAccountOpen] = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const dropdownRef = useRef(null);
  const drawerRef   = useRef(null);

  // Close account dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setAccountOpen(false);
      if (drawerRef.current   && !drawerRef.current.contains(e.target)   &&
          !e.target.closest('[data-hamburger]')) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLogout = () => { logout(); setAccountOpen(false); setMenuOpen(false); navigate('/'); };
  const handleSearch = (e) => { e.preventDefault(); setMenuOpen(false); };

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* ── Main bar ── */}
        <div className="bg-amazon-dark text-white">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2 px-3 py-2">

            {/* Hamburger — mobile only */}
            <button
              data-hamburger
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 shrink-0 border-2 border-transparent hover:border-white rounded p-1.5 transition-colors"
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center border-2 border-transparent hover:border-white rounded px-2 py-1 shrink-0">
              <span className="text-white font-bold text-xl tracking-tight">
                🛒 <span className="text-amazon-orange">Shop</span>
              </span>
            </Link>

            {/* Search — hidden on xs, visible from sm */}
            <form onSubmit={handleSearch} className="hidden sm:flex flex-1 mx-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-2 text-gray-900 text-sm rounded-l-md focus:outline-none min-w-0"
              />
              <button type="submit" className="bg-amazon-yellow hover:bg-amazon-orange px-4 rounded-r-md transition-colors shrink-0" aria-label="Search">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amazon-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
              </button>
            </form>

            {/* Account dropdown — hidden on mobile */}
            <div className="relative shrink-0 hidden md:block" ref={dropdownRef}>
              <button
                onClick={() => setAccountOpen((o) => !o)}
                className="flex flex-col border-2 border-transparent hover:border-white rounded px-2 py-1 text-left transition-colors"
              >
                <span className="text-xs text-gray-300">{user ? `Hello, ${user.username}` : 'Hello, Sign in'}</span>
                <span className="text-sm font-bold">Account ▾</span>
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-1 w-48 bg-white text-gray-800 rounded shadow-xl z-50 py-2">
                  {user ? (
                    <>
                      {user.role === 'admin' && (
                        <Link to="/admin" onClick={() => setAccountOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-100">
                          Admin Dashboard
                        </Link>
                      )}
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-600">
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link to="/login"    onClick={() => setAccountOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-100 font-semibold">Sign In</Link>
                      <Link to="/register" onClick={() => setAccountOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-100">Create Account</Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link to="/" className="relative flex items-end gap-1 border-2 border-transparent hover:border-white rounded px-2 py-1 shrink-0 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13M7 13L5.4 5M10 21a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm7 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-1 bg-amazon-orange text-amazon-dark text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="text-sm font-bold hidden sm:inline">Cart</span>
            </Link>

          </div>

          {/* Search bar — mobile only, below main bar */}
          <div className="sm:hidden px-3 pb-2">
            <form onSubmit={handleSearch} className="flex">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-3 py-2 text-gray-900 text-sm rounded-l-md focus:outline-none"
              />
              <button type="submit" className="bg-amazon-yellow hover:bg-amazon-orange px-3 rounded-r-md transition-colors" aria-label="Search">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amazon-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* ── Sub-header: categories (desktop) ── */}
        <div className="bg-amazon-nav text-white text-sm hidden md:block">
          <div className="max-w-[1400px] mx-auto flex items-center gap-1 px-4 overflow-x-auto scrollbar-hide">
            <button className="flex items-center gap-1 px-3 py-2 hover:border hover:border-white rounded whitespace-nowrap shrink-0">
              ☰ All
            </button>
            {CATEGORIES.map((cat) => (
              <button key={cat} className="px-3 py-2 hover:border hover:border-white rounded whitespace-nowrap shrink-0 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ── Mobile drawer overlay ── */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setMenuOpen(false)} />
      )}

      {/* ── Mobile drawer ── */}
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 h-full w-72 bg-amazon-dark text-white z-50 transform transition-transform duration-300 md:hidden overflow-y-auto
          ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between bg-amazon-nav px-4 py-3">
          <span className="font-bold text-lg">
            {user ? `Hello, ${user.username}` : 'Hello, Sign in'}
          </span>
          <button onClick={() => setMenuOpen(false)} className="text-white text-2xl leading-none">✕</button>
        </div>

        {/* Account links */}
        <div className="border-b border-gray-600 py-3 px-4">
          <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Account</p>
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-amazon-yellow">
                  Admin Dashboard
                </Link>
              )}
              <button onClick={handleLogout} className="block py-2 text-sm text-red-400 hover:text-red-300 w-full text-left">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login"    onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-amazon-yellow font-semibold">Sign In</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="block py-2 text-sm hover:text-amazon-yellow">Create Account</Link>
            </>
          )}
        </div>

        {/* Categories */}
        <div className="py-3 px-4">
          <p className="text-xs text-gray-400 uppercase font-semibold mb-2">Shop by Category</p>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setMenuOpen(false)}
              className="block w-full text-left py-2 text-sm hover:text-amazon-yellow border-b border-gray-700/50"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
