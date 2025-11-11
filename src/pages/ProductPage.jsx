import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE ;
import EmiPlanRow from '../components/EmiPlanRow';

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(null);
  const [purchaseLoading, setPurchaseLoading] = useState(false);
  const [purchaseError, setPurchaseError] = useState(null);

  useEffect(()=> {
    axios.get(`${API_BASE}/products/${slug}`).then(res => {
      setProduct(res.data);
    }).catch(err => console.error(err));
  }, [slug]);

  if (!product) return <div>Loading...</div>;

  const variant = product.variants[selectedVariantIndex];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="col-span-2 bg-white p-4 rounded shadow">
        <img src={variant.image} alt={product.name} className="w-full h-96 object-contain"/>
        <h1 className="text-2xl font-semibold mt-4">{product.name}</h1>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <p className="mt-2 text-gray-700">{product.description}</p>

        <div className="mt-4">
          <h3 className="font-medium">Variants</h3>
          <div className="flex gap-3 mt-2">
            {product.variants.map((v, idx) => (
              <button key={v.name} onClick={()=> setSelectedVariantIndex(idx)}
                className={`px-3 py-1 border rounded ${idx===selectedVariantIndex ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200'}`}>
                {v.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <aside className="bg-white p-4 rounded shadow">
        <div>
          <div className="text-gray-500 text-sm">Price</div>
          <div className="text-2xl font-bold">₹{variant.price}</div>
          <div className="text-sm line-through text-gray-400">MRP: ₹{variant.mrp}</div>
        </div>

        <div className="mt-4">
          <h4 className="font-medium">Available EMI Plans</h4>
          <div className="mt-2 space-y-2">
            {product.emiPlans.map((p, idx) => (
              <EmiPlanRow key={idx} plan={p} selected={idx===selectedPlanIndex} onSelect={() => setSelectedPlanIndex(idx)} />
            ))}
          </div>
        </div>

        <div className="mt-4">
          <button
            disabled={selectedPlanIndex===null || purchaseLoading}
            onClick={async () => {
              if (selectedPlanIndex === null) return;
              setPurchaseLoading(true);
              setPurchaseError(null);
              try {
                await axios.post(`${API_BASE}/products/${slug}/buy`, {
                  variantIndex: selectedVariantIndex,
                  emiIndex: selectedPlanIndex,
                  buyer: {} 
                });
                alert('Purchase saved');
              } catch (err) {
                console.error(err);
                setPurchaseError(err?.response?.data?.message || err.message || 'Failed to save purchase');
              } finally {
                setPurchaseLoading(false);
              }
            }}
            className={`w-full px-4 py-2 rounded ${selectedPlanIndex===null ? 'bg-gray-300' : 'bg-green-600 text-white'}`}>
            {purchaseLoading ? 'Processing...' : (selectedPlanIndex === null ? 'Select an EMI plan' : `Proceed: ₹${product.emiPlans[selectedPlanIndex].monthlyAmount}/mo for ${product.emiPlans[selectedPlanIndex].tenureMonths} months`)}
          </button>

          {purchaseError && <div className="text-sm text-red-600 mt-2">{purchaseError}</div>}
        </div>
      </aside>
    </div>
  );
}
