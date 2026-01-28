import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

export default function products() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  const [quantity, setQuantity] = useState(1);

  if (!product) return <p className="p-6 text-center">Product not found</p>;

  const increase = () => setQuantity(q => q + 1);
  const decrease = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <div className="max-w-7xl mx-auto p-6 flex flex-col md:flex-row gap-10">
      <div className="flex-1">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover rounded-lg shadow-lg"
          style={{ maxHeight: "500px" }}
        />
      </div>

      <div className="flex-1 flex flex-col">
        <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

        <div className="flex items-center mb-4">
          <span className="text-yellow-400 text-xl">★★★★☆</span>
          <span className="ml-2 text-gray-600">4.5 (200 Reviews)</span>
        </div>

        <p className="text-2xl font-semibold mb-4 text-green-700">{product.price}</p>

        <p className="mb-6">Pure A2 desi cow ghee</p>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Size</h3>
          <div className="flex gap-4">
            <button className="border border-gray-400 px-6 py-3 rounded hover:bg-gray-100">1000 ml ₹2198</button>
            <button className="border border-gray-400 px-6 py-3 rounded hover:bg-gray-100">1500 ml ₹3297</button>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold mb-2">Quantity</h3>
          <div className="flex items-center gap-4 border border-gray-400 rounded w-32 px-2">
            <button onClick={decrease} className="text-xl px-3">−</button>
            <span>{quantity}</span>
            <button onClick={increase} className="text-xl px-3">+</button>
          </div>
        </div>

        <button className="w-full border border-gray-400 rounded py-3 hover:bg-green-600 hover:text-white transition-colors">
          Add to cart
        </button>
      </div>
    </div>
  );
}
