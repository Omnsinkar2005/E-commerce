import React, { useEffect, useState, useMemo } from 'react';
import Layout from '../components/Layout';
import HeroSlider from '../components/HeroSlider';
import CategoryRow from '../components/CategoryRow';
import { getProducts } from '../api/products';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

// Maps keywords in product names → category display labels
const CATEGORY_RULES = [
  { label: 'Trending in Electronics',  keywords: ['headphone', 'keyboard', 'hub', 'usb', 'cable', 'monitor', 'laptop', 'phone', 'charger', 'speaker'] },
  { label: 'Fashion Picks',            keywords: ['shirt', 'shoe', 'dress', 'jacket', 'watch', 'bag', 'hat', 'pant', 'trouser', 'sneaker'] },
  { label: 'Books & Learning',         keywords: ['book', 'novel', 'guide', 'manual', 'textbook', 'journal'] },
  { label: 'Home & Kitchen',           keywords: ['kitchen', 'home', 'chair', 'table', 'lamp', 'pillow', 'mug', 'blender', 'pan'] },
  { label: 'Sports & Outdoors',        keywords: ['sport', 'gym', 'yoga', 'bike', 'ball', 'fitness', 'outdoor', 'tent'] },
];

function groupByCategory(products) {
  const assigned = new Set();
  const groups = [];

  for (const rule of CATEGORY_RULES) {
    const matched = products.filter((p) => {
      const lower = p.name.toLowerCase();
      return rule.keywords.some((kw) => lower.includes(kw));
    });
    if (matched.length) {
      matched.forEach((p) => assigned.add(p.id));
      groups.push({ label: rule.label, products: matched });
    }
  }

  // Remaining products go into "Featured Deals"
  const rest = products.filter((p) => !assigned.has(p.id));
  if (rest.length) groups.unshift({ label: 'Featured Deals', products: rest });

  return groups;
}

export default function Home() {
  const { user }        = useAuth();
  const { addToCart }   = useCart();
  const [products, setProducts] = useState([]);
  const [error, setError]       = useState(null);

  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message));
  }, []);

  const categories = useMemo(() => groupByCategory(products), [products]);

  const handleAddToCart = () => addToCart(1);

  if (error) return (
    <Layout>
      <p className="text-red-500 p-6">Error: {error}</p>
    </Layout>
  );

  return (
    <Layout>
      {/* ── Hero Slider ── */}
      <HeroSlider />

      {/* ── Deal banners row ── */}
      <div className="max-w-[1400px] mx-auto px-4 mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Today's Deals",    icon: '🔥', bg: 'bg-red-50   border-red-200'   },
          { label: 'New Arrivals',      icon: '✨', bg: 'bg-blue-50  border-blue-200'  },
          { label: 'Best Sellers',      icon: '🏆', bg: 'bg-yellow-50 border-yellow-200' },
          { label: 'Prime Offers',      icon: '⚡', bg: 'bg-green-50 border-green-200' },
        ].map(({ label, icon, bg }) => (
          <div
            key={label}
            className={`${bg} border rounded-lg p-4 text-center cursor-pointer hover:shadow-md transition-shadow`}
          >
            <div className="text-2xl mb-1">{icon}</div>
            <p className="text-sm font-semibold text-gray-700">{label}</p>
          </div>
        ))}
      </div>

      {/* ── Category rows ── */}
      <div className="max-w-[1400px] mx-auto px-4 py-8 space-y-2">
        {categories.length === 0 && (
          <p className="text-gray-400 text-center py-12">Loading products…</p>
        )}
        {categories.map(({ label, products: catProducts }) => (
          <CategoryRow
            key={label}
            title={label}
            products={catProducts}
            onAddToCart={handleAddToCart}
            isLoggedIn={!!user}
          />
        ))}
      </div>
    </Layout>
  );
}
