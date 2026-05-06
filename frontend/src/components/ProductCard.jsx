import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAddToCart, isLoggedIn }) {
  const { id, name, price, description, image_url } = product;

  return (
    <div className="bg-white rounded border border-gray-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex flex-col w-[220px] shrink-0 snap-start">
      {/* Image — links to detail page */}
      <Link to={`/product/${id}`} className="block relative">
        <img
          src={image_url}
          alt={name}
          className="w-full h-44 object-cover rounded-t"
        />
        {/* Prime badge */}
        <span className="absolute top-2 left-2 bg-[#00a8e0] text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
          ✓ prime
        </span>
      </Link>

      {/* Body */}
      <div className="p-3 flex flex-col flex-1">
        <Link to={`/product/${id}`} className="hover:text-amazon-orange">
          <h3 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2 leading-snug">
            {name}
          </h3>
        </Link>
        <p className="text-xs text-gray-400 mb-2 line-clamp-2 flex-1">{description}</p>

        {/* Rating stars (static decorative) */}
        <div className="flex items-center gap-1 mb-2">
          <span className="text-amazon-orange text-xs">★★★★☆</span>
          <span className="text-xs text-blue-600 hover:underline cursor-pointer">(128)</span>
        </div>

        {/* Price */}
        <div className="mb-1">
          <span className="text-xl font-bold text-gray-900">${Number(price).toFixed(2)}</span>
        </div>

        {/* Prime shipping line */}
        <p className="text-xs text-[#007185] mb-3 flex items-center gap-1">
          <span className="text-[#00a8e0] font-bold text-[10px] border border-[#00a8e0] px-1 rounded">prime</span>
          FREE delivery tomorrow
        </p>

        {/* CTA */}
        {isLoggedIn ? (
          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark text-sm font-semibold py-1.5 rounded transition-colors mt-auto"
          >
            Add to Cart
          </button>
        ) : (
          <p className="text-xs text-gray-400 text-center mt-auto pt-1">
            <a href="/login" className="text-blue-600 hover:underline">Sign in</a> to buy
          </p>
        )}
      </div>
    </div>
  );
}
