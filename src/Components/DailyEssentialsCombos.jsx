import React from "react";

const combos = [
  {
    id: 1,
    title: "Shubh Upahaar Hamper (Premium Gifting) - Mixed Dry Fruits",
    price: "₹3,235.00",
    image: "https://organictattva.com/cdn/shop/files/ShubhUpahaarHamper_PremiumGifting.jpg?v=1759745044&width=1100.png",
  },
  {
    id: 2,
    title: "Mithai Master Pack - A2 Cow Ghee – 500ml, Organic",
    price: "₹3,228.00",
    image: "https://organictattva.com/cdn/shop/files/MithaiMasterPack.jpg?v=1759743033&width=1100.png",
  },
  {
    id: 3,
    title: "Healthy Snacking Pack - Makhana – 200g, Quinoa Flour",
    price: "₹3,149.00",
    image: "https://organictattva.com/cdn/shop/files/HealthySnackingPack.jpg?v=1759743315&width=1100.png",
  },
  {
    id: 4,
    title: "Rasoi Essentials Pack - Chakki Atta (Whole Wheat)",
    price: "₹2,903.00",
    image: "https://organictattva.com/cdn/shop/files/DiwaliRasoiEssentialsPack.jpg?v=1759742570&width=1100.png",
  },
];

export default function DailyEssentialsCombos() {
  return (
    <section className="bg-white py-16 px-4">
      {/* Heading */}
      <h2 className="text-center text-3xl font-semibold text-[#5a2d0c] mb-12">
        Daily Essentials Combos
      </h2>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {combos.map((item) => (
          <div
            key={item.id}
            className="border rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition"
          >
            {/* Image */}
            <div className="flex justify-center mb-4">
              <img
                src={item.image}
                alt={item.title}
                className="h-56 object-contain"
              />
            </div>

            {/* Title */}
            <p className="text-sm text-gray-700 mb-2 line-clamp-2">
              {item.title}
            </p>

            {/* Price */}
            <p className="font-semibold text-lg mb-4">{item.price}</p>

            {/* Button */}
            <button className="bg-[#4b6f2c] text-white py-2 rounded-lg font-semibold hover:bg-[#3e5d25] transition">
              ADD TO CART
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
