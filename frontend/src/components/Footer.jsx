import React from 'react';
import { Link } from 'react-router-dom';

const COLUMNS = [
  {
    title: 'About Us',
    links: [
      { label: 'Our Story', to: '/' },
      { label: 'Careers', to: '/' },
      { label: 'Press Releases', to: '/' },
      { label: 'Blog', to: '/' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Your Account', to: '/' },
      { label: 'Returns & Replacements', to: '/' },
      { label: 'Shipping Rates', to: '/' },
      { label: 'Track a Package', to: '/' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Contact Us', to: '/' },
      { label: 'Live Chat', to: '/' },
      { label: 'Support Center', to: '/' },
      { label: 'Report an Issue', to: '/' },
    ],
  },
  {
    title: 'Shop',
    links: [
      { label: 'Electronics', to: '/' },
      { label: 'Fashion', to: '/' },
      { label: 'Books', to: '/' },
      { label: 'Home & Kitchen', to: '/' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-amazon-nav text-white mt-12">
      {/* Back to top */}
      <div
        className="bg-[#37475a] text-center py-3 text-sm cursor-pointer hover:bg-[#485769] transition-colors"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Back to top
      </div>

      {/* Columns */}
      <div className="max-w-[1400px] mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="font-bold text-base mb-3">{col.title}</h3>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-gray-300 text-sm hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="bg-amazon-dark py-4 text-center text-gray-400 text-xs">
        © {new Date().getFullYear()} Shop, Inc. All rights reserved.
      </div>
    </footer>
  );
}
