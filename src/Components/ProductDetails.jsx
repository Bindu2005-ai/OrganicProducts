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

  const sizes = [
    { label: "500 ml", price: 1099 },
    { label: "1000 ml", price: 2198 },
    { label: "1500 ml", price: 3297 },
  ];

  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [prevImageIndex, setPrevImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showMessage, setShowMessage] = useState(false);

  const product = products[selectedProductIndex];

  const changeImage = (idx) => {
    if (idx === selectedImageIndex) return;
    setPrevImageIndex(selectedImageIndex);
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedImageIndex(idx);
      setIsAnimating(false);
    }, 300);
  };

  const handleAddToCart = () => {
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const halfStar = product.rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    }
    if (halfStar) stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
    while (stars.length < 5) {
      stars.push(<FaRegStar key={stars.length} className="text-gray-300" />);
    }
    return stars;
  };

  return (
    <div className="max-w-8xl mx-auto px-5 py-8 flex flex-col md:flex-row gap-12">

      {/* PRODUCT LIST */}
      <div className="md:w-1/5 flex flex-col gap-3">
        {products.map((p, idx) => (
          <button
            key={idx}
            onClick={() => {
              setSelectedProductIndex(idx);
              setSelectedImageIndex(0);
              setPrevImageIndex(0);
              setSelectedSizeIndex(0);
              setQuantity(1);
            }}
            className={`px-4 py-3 rounded border text-left ${
              selectedProductIndex === idx
                ? "bg-brown-700 text-white"
                : "bg-gray-200"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* BIG IMAGE SECTION */}
      <div className="md:w-2/5">
        <div className="relative w-full h-[520px] overflow-hidden rounded-xl">

          {/* Previous Image */}
          {isAnimating && (
            <img
              src={product.images[prevImageIndex]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 -translate-x-full"
            />
          )}

          {/* Current Image */}
          <img
            src={product.images[selectedImageIndex]}
            alt={product.name}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-300
              ${isAnimating ? "translate-x-full" : "translate-x-0"}
            `}
          />
        </div>

        {/* THUMBNAILS */}
        <div className="flex gap-4 mt-6">
          {product.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt=""
              onClick={() => changeImage(idx)}
              className={`w-24 h-24 object-cover rounded-lg cursor-pointer border-2 transition
                ${idx === selectedImageIndex ? "border-green-700" : "border-gray-300"}
              `}
            />
          ))}
        </div>
      </div>

      {/* DETAILS */}
      <div className="md:w-2/5">
        <h1 className="text-4xl font-bold mb-3">{product.name}</h1>

        <div className="flex items-center gap-2 mb-3">
          {renderStars()}
          <span className="text-sm text-gray-600">{product.rating} (200 Reviews)</span>
        </div>

        <p className="text-2xl font-semibold mb-5">
          ₹{sizes[selectedSizeIndex].price.toLocaleString()}
        </p>

        <p className="mb-6 text-lg">{product.description}</p>

        {/* SIZE */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Size</h3>
          <div className="flex gap-3">
            {sizes.map((size, i) => (
              <button
                key={i}
                onClick={() => setSelectedSizeIndex(i)}
                className={`px-5 py-3 border rounded ${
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

        {/* QUANTITY */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Quantity</h3>
          <div className="inline-flex items-center border rounded">
            <button className="px-4" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
            <span className="px-8">{quantity}</span>
            <button className="px-4" onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex gap-5">
          <button
            onClick={handleAddToCart}
            className="flex-1 border border-brown-700 text-brown-700 py-4 rounded hover:bg-brown-50"
          >
            Add to cart
          </button>
          <button className="flex-1 bg-brown-700 text-white py-4 rounded hover:bg-brown-800">
            Buy Now
          </button>
        </div>

        {showMessage && (
          <p className="mt-5 text-green-700 font-semibold">
            ✅ {quantity} item(s) added to cart
          </p>
        )}
      </div>
    </div>
  );
}
