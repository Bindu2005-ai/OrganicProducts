import React, { useState } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

export default function ProductDetails() {
  const products = [
    {
      name: "Desi Cow Ghee",
      images: ["ghee.png", "ghee2.png", "ghee3.png", "ghee4.png"],
      rating: 4.5,
      description: "Pure A2 desi cow ghee",
    },
    {
      name: "Cold Pressed Mustard Oil",
      images: ["mustard.png", "mustard1.png", "mustard2.png", "mustard3.png"],
      rating: 4.3,
      description: "Cold pressed mustard oil",
    },
    {
      name: "Organic Toor Dal",
      images: ["dal.png", "dal1.png", "dal2.png", "dal4.png"],
      rating: 4.4,
      description: "Premium quality organic dal",
    },
    {
      name: "Organic Makhana",
      images: ["makhana.png", "makhana1.png", "makhana2.png", "makhana3.png"],
      rating: 4.6,
      description: "Healthy roasted makhana",
    },
  ];

  // ======== Local state ========
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const product = products[selectedProductIndex];

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showMessage, setShowMessage] = useState(false);

  const sizes = [
    { label: "500 ml", price: 1099 },
    { label: "1000 ml", price: 2198 },
    { label: "1500 ml", price: 3297 },
  ];

  // ======== Add to cart ========
  const handleAddToCart = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  };

  // ======== Render stars ========
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating || 0);
    const halfStar = product.rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={"full" + i} className="text-yellow-400" />);
    }
    if (halfStar) stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
    while (stars.length < 5) {
      stars.push(<FaRegStar key={"empty" + stars.length} className="text-gray-300" />);
    }
    return stars;
  };

  return (
    <div className="max-w-8xl mx-auto p-5 flex flex-col-white md:flex-row gap-10">
      
      {/* ======== Product Selection ======== */}
      <div className="md:w-1/5 mb-6 md:mb-0 flex flex-col gap-3">
        {products.map((p, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedProductIndex(idx);
              setSelectedImageIndex(0);
              setSelectedSizeIndex(0);
              setQuantity(1);
            }}
            className={`px-4 py-2 rounded border ${
              selectedProductIndex === idx
                ? "bg-brown-700 text-white border-brown-700"
                : "bg-gray-200 border-gray-300"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* ======== Images ======== */}
      <div className="md:w-1/4 space-y-8">
        <img
          src={product.images[selectedImageIndex]}
          alt={product.name}
          className="w-full h-[400px] object-cover rounded-lg transition"
        />

        <div className="flex gap-3 overflow-x-auto">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt={`${product.name}-${idx + 1}`}
              onClick={() => setSelectedImageIndex(idx)}
              className={`w-20 h-20 object-cover rounded-lg cursor-pointer border-2 transition-all
                ${
                  idx === selectedImageIndex
                    ? "border-green-700 blur-0 opacity-100"
                    : "border-gray-300 blur-[1px] opacity-80 hover:blur-0 hover:opacity-100"
                }
              `}
            />
          ))}
        </div>
      </div>

      {/* ======== Product Details ======== */}
      <div className="md:w-2/5">
        <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

        <div className="flex items-center gap-2 mb-2">
          {renderStars()}
          <span className="text-sm text-gray-600">{product.rating} (200 Reviews)</span>
        </div>

        <p className="text-xl font-semibold mb-4">
          ₹{sizes[selectedSizeIndex].price.toLocaleString()}
        </p>

        <p className="mb-4">{product.description}</p>

        {/* Sizes */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Size</h3>
          <div className="flex gap-3 flex-wrap">
            {sizes.map((size, i) => (
              <button
                key={i}
                onClick={() => setSelectedSizeIndex(i)}
                className={`px-4 py-2 border rounded ${
                  selectedSizeIndex === i
                    ? "bg-brown-700 text-white"
                    : "bg-gray-200"
                }`}
              >
                {size.label} <br />₹{size.price}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Quantity</h3>
          <div className="inline-flex items-center border rounded">
            <button
              className="px-3"
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="px-6">{quantity}</span>
            <button
              className="px-3"
              onClick={() => setQuantity(q => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleAddToCart}
            className="flex-1 border border-brown-700 text-brown-700 py-3 rounded hover:bg-brown-50"
          >
            Add to cart
          </button>

          <button className="flex-1 bg-brown-700 text-white py-3 rounded hover:bg-brown-800">
            Buy Now
          </button>
        </div>

        {/* Add to Cart Message */}
        {showMessage && (
          <p className="mt-4 text-green-700 font-semibold">
            ✅ {quantity} item(s) added to cart
          </p>
        )}
      </div>
    </div>
  );
}
