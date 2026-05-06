import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { getProduct } from '../api/products';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// Generate extra gallery images from the main image (placeholder variants)
function buildGallery(image_url, name) {
  if (!image_url) return [];
  const colors = ['?text=' + encodeURIComponent(name), '?text=View+2', '?text=View+3', '?text=View+4'];
  const base = image_url.split('?')[0];
  return colors.map((q) => base + q);
}

export default function ProductDetail() {
  const { id }          = useParams();
  const navigate        = useNavigate();
  const { user }        = useAuth();
  const { addToCart }   = useCart();

  const [product, setProduct]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty]           = useState(1);
  const [added, setAdded]       = useState(false);

  useEffect(() => {
    setLoading(true);
    getProduct(id)
      .then((res) => { setProduct(res.data); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  }, [id]);

  if (loading) return (
    <Layout>
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-10 h-10 border-4 border-amazon-yellow border-t-transparent rounded-full animate-spin" />
      </div>
    </Layout>
  );

  if (error || !product) return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-red-500 mb-4">Product not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">← Back to Home</Link>
      </div>
    </Layout>
  );

  const gallery = buildGallery(product.image_url, product.name);

  const handleAddToCart = () => {
    if (!user) return navigate('/login');
    addToCart(qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!user) return navigate('/login');
    addToCart(qty);
    navigate('/');
  };

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="max-w-[1400px] mx-auto px-4 pt-4 pb-2 text-xs text-gray-500 flex items-center gap-1 flex-wrap">
        <Link to="/" className="hover:text-amazon-orange hover:underline">Home</Link>
        <span>›</span>
        {product.category_name && (
          <>
            <span className="hover:text-amazon-orange hover:underline cursor-pointer">{product.category_name}</span>
            <span>›</span>
          </>
        )}
        {product.subcategory_name && (
          <>
            <span className="hover:text-amazon-orange hover:underline cursor-pointer">{product.subcategory_name}</span>
            <span>›</span>
          </>
        )}
        <span className="text-gray-800 font-medium truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* ── Main two-column layout ── */}
      <div className="max-w-[1400px] mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── LEFT: Image gallery ── */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:w-[420px] shrink-0">

            {/* Thumbnails — horizontal on mobile/tablet, vertical on lg */}
            <div className="flex sm:flex-col lg:flex-col gap-2 order-2 sm:order-1">
              {gallery.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-14 h-14 rounded border-2 overflow-hidden shrink-0 transition-all
                    ${activeImg === i ? 'border-amazon-orange shadow-md' : 'border-gray-200 hover:border-gray-400'}`}
                >
                  <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="flex-1 order-1 sm:order-2 bg-white rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center min-h-[300px] lg:min-h-[400px]">
              <img
                src={gallery[activeImg] || product.image_url}
                alt={product.name}
                className="w-full h-full object-contain max-h-[420px] p-4 transition-opacity duration-200"
              />
            </div>
          </div>

          {/* ── MIDDLE: Product info ── */}
          <div className="flex-1 min-w-0">
            {/* Title */}
            <h1 className="text-xl sm:text-2xl font-medium text-gray-900 leading-snug mb-2">
              {product.name}
            </h1>

            {/* Brand / category */}
            {product.category_name && (
              <p className="text-sm text-[#007185] mb-1">
                Category: <span className="hover:underline cursor-pointer">{product.category_name}</span>
                {product.subcategory_name && <> › <span className="hover:underline cursor-pointer">{product.subcategory_name}</span></>}
              </p>
            )}

            {/* Rating row */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-amazon-orange text-lg">★★★★☆</span>
              <span className="text-sm text-[#007185] hover:underline cursor-pointer">2,847 ratings</span>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-[#007185] hover:underline cursor-pointer">142 answered questions</span>
            </div>

            <hr className="border-gray-200 mb-4" />

            {/* Price block */}
            <div className="mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-gray-500">Price:</span>
                <span className="text-3xl font-bold text-gray-900">${Number(product.price).toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">All prices include applicable taxes.</p>
            </div>

            {/* Prime badge */}
            <div className="flex items-center gap-2 mb-4 bg-blue-50 border border-blue-100 rounded px-3 py-2 w-fit">
              <span className="text-[#00a8e0] font-bold text-sm border border-[#00a8e0] px-1.5 py-0.5 rounded text-xs">prime</span>
              <span className="text-sm text-gray-700">FREE delivery <strong>tomorrow</strong></span>
            </div>

            {/* Description */}
            {product.description && (
              <div className="mb-5">
                <h3 className="font-semibold text-gray-800 mb-1">About this item</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Feature bullets (decorative) */}
            <ul className="text-sm text-gray-600 space-y-1 mb-5 list-none">
              {['Premium quality materials', 'Easy to set up and use', '1-year manufacturer warranty', 'Compatible with all major platforms'].map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="text-amazon-orange mt-0.5">›</span> {f}
                </li>
              ))}
            </ul>
          </div>

          {/* ── RIGHT: Buy box ── */}
          <div className="lg:w-64 shrink-0">
            <div className="border border-gray-200 rounded-lg p-5 bg-white shadow-sm sticky top-[120px]">
              {/* Price */}
              <p className="text-2xl font-bold text-gray-900 mb-1">${Number(product.price).toFixed(2)}</p>

              {/* Delivery */}
              <p className="text-sm text-[#007185] mb-1">
                FREE delivery <strong className="text-gray-900">tomorrow</strong>
              </p>
              <p className="text-xs text-gray-500 mb-3">Order within <span className="text-green-600 font-semibold">5 hrs 23 mins</span></p>

              {/* Stock */}
              <p className="text-green-600 font-semibold text-sm mb-4">In Stock</p>

              {/* Quantity selector */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded w-fit overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-lg leading-none transition-colors"
                  >
                    −
                  </button>
                  <span className="px-4 py-1.5 text-sm font-semibold min-w-[2.5rem] text-center border-x border-gray-300">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-lg leading-none transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-2.5 rounded-full font-semibold text-sm transition-all mb-3
                  ${added
                    ? 'bg-green-500 text-white'
                    : 'bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark'}`}
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>

              {/* Buy Now */}
              <button
                onClick={handleBuyNow}
                className="w-full py-2.5 rounded-full font-semibold text-sm bg-amazon-orange hover:bg-[#e07b00] text-white transition-colors mb-4"
              >
                Buy Now
              </button>

              {/* Trust signals */}
              <div className="text-xs text-gray-500 space-y-1 border-t border-gray-100 pt-3">
                <p><span className="font-semibold text-gray-700">Ships from</span> Shop Warehouse</p>
                <p><span className="font-semibold text-gray-700">Sold by</span> Shop Inc.</p>
                <p><span className="font-semibold text-gray-700">Returns</span> 30-day return policy</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
