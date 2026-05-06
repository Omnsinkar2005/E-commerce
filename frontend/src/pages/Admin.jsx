import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/products';
import { getCategories } from '../api/categories';

const EMPTY_FORM = { name: '', price: '', description: '', image_url: '', category_id: '', subcategory_id: '' };

export default function Admin() {
  const [products, setProducts]     = useState([]);
  const [categories, setCategories] = useState([]);
  const [showModal, setShowModal]   = useState(false);
  const [editing, setEditing]       = useState(null);
  const [form, setForm]             = useState(EMPTY_FORM);
  const [error, setError]           = useState(null);

  const load = () =>
    getProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => setError(err.message));

  useEffect(() => {
    load();
    getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  // Subcategories for the currently selected category
  const subcategories = categories.find((c) => c.id === Number(form.category_id))?.sub_categories ?? [];

  const openAdd = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      name:           p.name,
      price:          p.price,
      description:    p.description    || '',
      image_url:      p.image_url      || '',
      category_id:    categories.find((c) => c.name === p.category_name)?.id || '',
      subcategory_id: p.subcategory_id || '',
    });
    setShowModal(true);
  };

  const closeModal = () => { setShowModal(false); setError(null); };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Reset subcategory when category changes
    if (name === 'category_id') {
      setForm((f) => ({ ...f, category_id: value, subcategory_id: '' }));
    } else {
      setForm((f) => ({ ...f, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name:           form.name,
      price:          parseFloat(form.price),
      description:    form.description,
      image_url:      form.image_url,
      subcategory_id: form.subcategory_id ? Number(form.subcategory_id) : null,
    };
    try {
      editing ? await updateProduct(editing.id, payload) : await createProduct(payload);
      await load();
      closeModal();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-amazon-dark">Admin Dashboard</h1>
          <button
            onClick={openAdd}
            className="bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark font-semibold px-4 py-2 rounded transition-colors"
          >
            + Add Product
          </button>
        </div>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <div className="bg-white rounded border border-gray-200 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['ID', 'Name', 'Price', 'Category', 'Subcategory', 'Actions'].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-400">{p.id}</td>
                  <td className="px-4 py-3 font-medium max-w-[180px] truncate">{p.name}</td>
                  <td className="px-4 py-3 text-red-700 font-semibold">${Number(p.price).toFixed(2)}</td>
                  <td className="px-4 py-3">
                    {p.category_name
                      ? <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded-full">{p.category_name}</span>
                      : <span className="text-gray-300 text-xs">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    {p.subcategory_name
                      ? <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-0.5 rounded-full">{p.subcategory_name}</span>
                      : <span className="text-gray-300 text-xs">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => openEdit(p)}
                        className="bg-yellow-400 hover:bg-yellow-500 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Modal ── */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-5">{editing ? 'Edit Product' : 'Add Product'}</h2>
            {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Text / number fields */}
              {[
                { name: 'name',        type: 'text',   label: 'Name',        required: true  },
                { name: 'price',       type: 'number', label: 'Price',       required: true  },
                { name: 'description', type: 'text',   label: 'Description', required: false },
                { name: 'image_url',   type: 'text',   label: 'Image URL',   required: false },
              ].map(({ name, type, label, required }) => (
                <div key={name}>
                  <label className="block text-sm font-semibold mb-1">{label}</label>
                  <input
                    name={name}
                    type={type}
                    step={name === 'price' ? '0.01' : undefined}
                    value={form[name]}
                    onChange={handleChange}
                    required={required}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amazon-yellow"
                  />
                </div>
              ))}

              {/* Category dropdown */}
              <div>
                <label className="block text-sm font-semibold mb-1">Category</label>
                <select
                  name="category_id"
                  value={form.category_id}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amazon-yellow bg-white"
                >
                  <option value="">— Select category —</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Subcategory dropdown — only shown when a category is selected */}
              <div>
                <label className="block text-sm font-semibold mb-1">Subcategory</label>
                <select
                  name="subcategory_id"
                  value={form.subcategory_id}
                  onChange={handleChange}
                  disabled={!form.category_id}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amazon-yellow bg-white disabled:bg-gray-100 disabled:text-gray-400"
                >
                  <option value="">— Select subcategory —</option>
                  {subcategories.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-sm font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amazon-yellow hover:bg-amazon-orange text-amazon-dark rounded text-sm font-semibold transition-colors"
                >
                  {editing ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
}
