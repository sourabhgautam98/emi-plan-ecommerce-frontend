import React, { useEffect, useState } from 'react';
import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE ;
import { Link } from 'react-router-dom';

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(()=> {
    axios.get(`${API_BASE}/products`).then(res => setProducts(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product._id} className="bg-white rounded shadow p-4">
            <img src={product.variants?.[0]?.image} alt={product.name} className="w-full h-48 object-cover rounded" />
            <h2 className="mt-3 font-semibold">{product.name}</h2>
            <p className="text-sm text-gray-500">{product.brand}</p>
            <div className="mt-2">
              <span className="text-lg font-bold">₹{product.variants?.[0]?.price}</span>
              <span className="text-sm line-through text-gray-400 ml-2">₹{product.variants?.[0]?.mrp}</span>
            </div>
            <Link to={`/products/${product.slug}`} className="inline-block mt-3 bg-indigo-600 text-white px-4 py-2 rounded">View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
