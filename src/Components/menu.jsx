// Menu.jsx
import React from "react";
import { useLocation } from "react-router-dom";

const products = [
  // 1️⃣ Combos & Deals
  {
    name: "Breakfast Combo Pack",
    price: "₹799",
    category: "Combos & Deals",
    img: "https://organictattva.com/cdn/shop/files/Artboard-1_Breakfast_Combo_eaa687b6-b7da-4ceb-8106-f84aca997034.png?v=1719294524&width=1100.jpg",
  },
  {
    name: "Masalas Combo",
    price: "₹950",
    category: "Combos & Deals",
    img: "https://organictattva.com/cdn/shop/files/Artboard-1_Masalas_Combo_a988a49a-5eb6-467b-93ec-9fd616816c53.jpg?v=1719294451&width=1100.jpg",
  },
  {
    name: "Dry Fruits Combo",
    price: "₹1,299",
    category: "Combos & Deals",
    img: "https://organictattva.com/cdn/shop/files/Artboard-1_Dry-_Fruits_Combo_5c2a36ec-ee99-4d15-b255-60bf64e72ea5.jpg?v=1719294550&width=1100.jpg",
  },
  {
    name: "Healthy Family Combo",
    price: "₹1,499",
    category: "Combos & Deals",
    img: "https://organictattva.com/cdn/shop/files/HealthySnackingPack.jpg?v=1759743315&width=1100.jpg",
  },

  // 2️⃣ Flours & Suji
  {
    name: "Organic Wheat Flour",
    price: "₹199",
    category: "Flours & Suji",
    img: "https://organictattva.com/cdn/shop/files/1_1_29e7ef38-64ad-473a-b23e-5a5862edba81.jpg?v=1765785363.jpg",
  },
  {
    name: "Organic Suji",
    price: "₹159",
    category: "Flours & Suji",
    img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-suji.jpg?v=1765542415.jpg",
  },
  {
    name: "Organic Besan",
    price: "₹189",
    category: "Flours & Suji",
    img: "https://organictattva.com/cdn/shop/files/2_44f84134-844b-459d-880d-2247a3173d84.jpg?v=1765543881.jpg",
  },
  {
    name: "Multigrain Atta",
    price: "₹249",
    category: "Flours & Suji",
    img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-multigrain-flour.jpg?v=1758625838.jpg",
  },

  // 3️⃣ Rice & Rice Products
  {
    name: "Organic Sona Masuri Rice",
    price: "₹239",
    category: "Rice & Rice Products",
    img: "https://organictattva.com/cdn/shop/files/Sonamasuri_Brown_rice_1Kg_Tilling_4.jpg?v=1765880614&width=1100.jpg",
  },
  {
    name: "Organic Red Rice",
    price: "₹299",
    category: "Rice & Rice Products",
    img: "https://organictattva.com/cdn/shop/files/Red_rice_Tilling_4.jpg?v=1765879462&width=1100.jpg",
  },
  {
    name: "Poha Rice",
    price: "₹129",
    category: "Rice & Rice Products",
    img: "https://organictattva.com/cdn/shop/files/Poha_500g_Tilling_4.jpg?v=1765877298&width=1100.jpg",
  },
  {
    name: "Rice Idli Podi",
    price: "₹149",
    category: "Rice & Rice Products",
    img: "https://organictattva.com/cdn/shop/files/idli_rice.jpg?v=1768372386&width=1100.jpg",
  },

  // 4️⃣ Pulses & Dal
  {
    name: "Organic Moong Dal",
    price: "₹129",
    category: "Pulses & Dal",
    img: "https://organictattva.com/cdn/shop/files/1_91fdbc5b-8848-444a-821b-ad276f1e42b6.jpg?v=1765542731.jpg",
  },
  {
    name: "Organic Mix Dal",
    price: "₹135",
    category: "Pulses & Dal",
    img: "https://organictattva.com/cdn/shop/files/Mix_dal_500g_Tilling_4.jpg?v=1765805312&width=1100.jpg",
  },
  {
    name: "Chana Dal",
    price: "₹145",
    category: "Pulses & Dal",
    img: "https://organictattva.com/cdn/shop/files/Roasted_Chana_Dal_500g_Tilling_4.jpg?v=1765880270&width=1100.jpg",
  },
  {
    name: "Urad Dal",
    price: "₹155",
    category: "Pulses & Dal",
    img: "https://organictattva.com/cdn/shop/files/Urad_Dal_Whole_White_1kg_Tilling_4.jpg?v=1765805532&width=1100.jpg",
  },

  // 5️⃣ Oil & Ghee
  {
    name: "Organic Mustard Oil",
    price: "₹349",
    category: "Oil & Ghee",
    img: "https://organictattva.com/cdn/shop/files/Mustard_Oil-01_32bb1bbe-3002-4a9e-90c0-080d73a8bcb4.jpg?v=1765784713.jpg",
  },
  {
    name: "Cold Pressed Coconut Oil",
    price: "₹699",
    category: "Oil & Ghee",
    img: "https://organictattva.com/cdn/shop/files/Coconut_Oil_1_Litre_Tilling_4.jpg?v=1765868047&width=1100.jpg",
  },
  {
    name: "Cold Pressed Groundnut Oil",
    price: "₹499",
    category: "Oil & Ghee",
    img: "https://organictattva.com/cdn/shop/files/3_4.jpg?v=1765544189.jpg",
  },
  {
    name: "Organic Ghee",
    price: "₹999",
    category: "Oil & Ghee",
    img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-cow-ghee.jpg?v=1758625656.jpg",
  },

  // 6️⃣ Salts, Sugar & Jaggery
  {
    name: "Organic Pink Salt",
    price: "₹80",
    category: "Salts, Sugar & Jaggery",
    img: "https://organictattva.com/cdn/shop/files/Himalayan_Pink_Rock_Salt_Granules_500g_Tilling_4.jpg?v=1765862034&width=1100.jpg",
  },
  {
    name: "Organic Jaggery",
    price: "₹90",
    category: "Salts, Sugar & Jaggery",
    img: "https://organictattva.com/cdn/shop/files/1_1_694dec63-54eb-4eb8-a2c8-c7f36f3051b4.jpg?v=1765542250.jpg",
  },
  {
    name: "Brown Sugar",
    price: "₹85",
    category: "Salts, Sugar & Jaggery",
    img: "https://organictattva.com/cdn/shop/files/Brown_sugar_4_d83acb0e-33b0-4d3c-b365-8827d9f7b29b.jpg?v=1765865856&width=1100.jpg",
  },
  {
    name: "Rock Salt",
    price: "₹58",
    category: "Salts, Sugar & Jaggery",
    img: "https://organictattva.com/cdn/shop/files/Black_Salt_500g_4.jpg?v=1765861756&width=1100.jpg",
  },

  // 7️⃣ Spices & Masalas
  {
    name: "Organic Turmeric Powder",
    price: "₹120",
    category: "Spices & Masalas",
    img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-turmeric-powder.jpg?v=1765784743.jpg",
  },
  {
    name: "Organic Red Chilli Powder",
    price: "₹140",
    category: "Spices & Masalas",
    img: "https://organictattva.com/cdn/shop/files/Red_Chilli_Whole_100g_Tilling_4.jpg?v=1765879141&width=1100.jpg",
  },
  {
    name: "Coriander Powder",
    price: "₹130",
    category: "Spices & Masalas",
    img: "https://organictattva.com/cdn/shop/files/Dhniya_Powder_1.3.2.jpg?v=1757929045.jpg",
  },
  {
    name: "Garam Masala",
    price: "₹150",
    category: "Spices & Masalas",
    img: "https://organictattva.com/cdn/shop/files/Garam_masala_01-min.jpg?v=1757917155.jpg",
  },

  // 8️⃣ Dry Fruits & Nuts
  {
    name: "Kashmiri Walnuts",
    price: "₹300",
    category: "Dry Fruits & Nuts",
    img: "https://organictattva.com/cdn/shop/files/2_3.jpg?v=1761828397.jpg",
  },
  {
    name: "Organic Almonds",
    price: "₹280",
    category: "Dry Fruits & Nuts",
    img: "https://organictattva.com/cdn/shop/files/2_dc44ee52-ca56-4038-9c27-39ea8aaa3ae1.jpg?v=1761825263.jpg",
  },
  {
    name: "Organic Cashews",
    price: "₹220",
    category: "Dry Fruits & Nuts",
    img: "https://organictattva.com/cdn/shop/files/Cashews_250g_Tilling_4.jpg?v=1765866244&width=1100.jpg",
  },
  {
    name: "Makhana",
    price: "₹579",
    category: "Dry Fruits & Nuts",
    img: "https://organictattva.com/cdn/shop/files/1_1_ad673d3b-0aa5-44e0-a509-54b17786d567.jpg?v=1761825506.jpg",
  },

  // 9️⃣ Health Foods
  {
    name: "Organic Psyllium Husk ",
    price: "₹149",
    category: "Health Foods",
    img: "https://organictattva.com/cdn/shop/files/Psyllium_Husk_100g_tilling_4.jpg?v=1765877502&width=1100.jpg",
  },
  {
    name: "Chia Seeds",
    price: "₹119",
    category: "Health Foods",
    img: "https://organictattva.com/cdn/shop/files/Chia_Seeds_100g_Tilling_4.jpg?v=1765867162&width=1100.jpg",
  },
  {
    name: "Flax Seeds",
    price: "₹78",
    category: "Health Foods",
    img: "https://organictattva.com/cdn/shop/files/Flax_Seeds_500g_Tilling_4.jpg?v=1765870388&width=1100.jpg",
  },
  {
    name: "Organic Quinoa",
    price: "₹199",
    category: "Health Foods",
    img: "https://organictattva.com/cdn/shop/files/Quinoa_tilling_4.jpg?v=1765877806&width=1100.jpg",
  },

  // 🔟 Teas & Coffee
  {
    name: "Organic Filter Coffee",
    price: "₹249",
    category: "Teas & Coffee",
    img: "https://organictattva.com/cdn/shop/files/Filter_Coffee_200g_Granules_Tilling_4.jpg?v=1765870185&width=1100.jpg",
  },
  {
    name: "Organic Green Tea",
    price: "₹269",
    category: "Teas & Coffee",
    img: "https://organictattva.com/cdn/shop/files/Green_Tea_20_teabags_tillling_4_21361b70-c25c-4534-8965-fe53f1385269.jpg?v=1765874239.jpg",
  },
  {
    name: "Organic Tulsi Lemon Tea",
    price: "₹399",
    category: "Teas & Coffee",
    img: "https://organictattva.com/cdn/shop/files/Tulsi_Lemon_Tea_20_Tea_Bags_tillling_4.jpg?v=1765882332&width=1100.jpg",
  },
  {
    name: "Organic Tulsi Ginger Tea",
    price: "₹229",
    category: "Teas & Coffee",
    img: "https://organictattva.com/cdn/shop/files/Tulsi_Ginger_Tea_20_teabags_tillling_4.jpg?v=1765881865&width=1100.jpg",
  },
];

export default function Menu() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const category = query.get("category");

  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="max-w-9xl mx-auto p-4">
      <h1 className="text-6xl font-bold mb-7">
        {category ? category : "All Products"}
      </h1>

      {filteredProducts.length === 0 ? (
        <p>No products found for this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-4 text-center hover:shadow-lg transition"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-90 object-cover rounded mb-4"
              />
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-green-700 font-bold mt-2">{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
