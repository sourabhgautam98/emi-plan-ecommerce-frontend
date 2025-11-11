import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ProductList from './pages/ProductList';
import ProductPage from './pages/ProductPage';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <div className="container mx-auto">
          <Link to="/" className="text-xl font-bold">EMI Shop</Link>
        </div>
      </header>
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<ProductList/>} />
          <Route path="/products/:slug" element={<ProductPage/>} />
        </Routes>
      </main>
    </div>
  );
}
