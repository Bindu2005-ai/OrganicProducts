import React, { useState } from "react";
import { useLocation,useNavigate } from "react-router-dom";

export default function Menu() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const category = new URLSearchParams(search).get("category");

  const [cart, setCart] = useState([]);
   // ⭐ Rating generator (3.5 – 4.9)
  const generateRating = (id) => {
    const ratings = [ 3.5, 3.8, 4.1, 4.3, 4.5, 4.6, 4.8,5.0];
    return ratings[id % ratings.length];
  };


const products = [
  { id: 1, name: "Breakfast Combo Pack", price: "₹799", category: "Combos & Deals", img: "https://organictattva.com/cdn/shop/files/Artboard-1_Breakfast_Combo_eaa687b6-b7da-4ceb-8106-f84aca997034.png?v=1719294524&width=1100" },
  { id: 2, name: "Masalas Combo", price: "₹950", category: "Combos & Deals", img: "https://organictattva.com/cdn/shop/files/Artboard-1_Masalas_Combo_a988a49a-5eb6-467b-93ec-9fd616816c53.jpg?v=1719294451&width=1100" },
  { id: 3, name: "Dry Fruits Combo", price: "₹1,299", category: "Combos & Deals", img: "https://organictattva.com/cdn/shop/files/Artboard-1_Dry-_Fruits_Combo_5c2a36ec-ee99-4d15-b255-60bf64e72ea5.jpg?v=1719294550&width=1100" },
  { id: 4, name: "Healthy Family Combo", price: "₹1,499", category: "Combos & Deals", img: "https://organictattva.com/cdn/shop/files/HealthySnackingPack.jpg?v=1759743315&width=1100" },
  { id: 5, name: "Cold Pressed Oils Combo", price: "₹899", category: "Combos & Deals", img: "https://organictattva.com/cdn/shop/files/Artboard-1_Oil_Combo_3985d322-25d3-4a71-bc9d-edaa07e93081.jpg?v=1719294508&width=1100" },
  { id: 6, name: "Everyday Spices Combo", price: "₹1,199", category: "Combos & Deals", img: "https://organictattva.com/cdn/shop/files/Artboard-1_Everyday_Spices_Combo_5e26dc7e-58d0-46dd-b213-f960faee75a2.jpg?v=1719294431&width=750" },

  { id: 7, name: "Organic Wheat Flour", price: "₹199", category: "Flours & Suji", img: "https://organictattva.com/cdn/shop/files/1_1_29e7ef38-64ad-473a-b23e-5a5862edba81.jpg?v=1765785363" },
  { id: 8, name: "Organic Suji", price: "₹159", category: "Flours & Suji", img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-suji.jpg?v=1765542415" },
  { id: 9, name: "Organic Besan", price: "₹189", category: "Flours & Suji", img: "https://organictattva.com/cdn/shop/files/2_44f84134-844b-459d-880d-2247a3173d84.jpg?v=1765543881" },
  { id: 10, name: "Multigrain Flour", price: "₹249", category: "Flours & Suji", img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-multigrain-flour.jpg?v=1758625838" },
  { id: 11, name: "Organic Ragi Flour", price: "₹179", category: "Flours & Suji", img: "https://organictattva.com/cdn/shop/files/Ragi_Flour_500g_tilling_4.jpg?v=1765878196" },
  { id: 12, name: "Organic Rice Flour", price: "₹169", category: "Flours & Suji", img: "https://organictattva.com/cdn/shop/files/Rice_Flour_500g_Tilling_4.jpg?v=1765879871" },

  { id: 13, name: "Sona Masuri Rice", price: "₹239", category: "Rice & Rice Products", img: "https://organictattva.com/cdn/shop/files/1_3564e91b-48ac-4218-b628-1a688ce95d98.jpg?v=1765542925" },
  { id: 14, name: "Red Rice", price: "₹299", category: "Rice & Rice Products", img: "https://organictattva.com/cdn/shop/files/Red_rice_Tilling_4.jpg?v=1765879462" },
  { id: 15, name: "Poha Rice", price: "₹129", category: "Rice & Rice Products", img: "https://organictattva.com/cdn/shop/files/Poha_500g_Tilling_4.jpg?v=1765877298" },
  { id: 16, name: "Idli Rice", price: "₹149", category: "Rice & Rice Products", img: "https://organictattva.com/cdn/shop/files/idli_rice.jpg?v=1768372386" },
  { id: 17, name: "Basmati Rice", price: "₹349", category: "Rice & Rice Products", img: "https://organictattva.com/cdn/shop/files/1_1_2845ed98-0711-4fd9-8320-18a252e2b2c9.jpg?v=1761826280" },
  { id: 18, name: "Brown Rice", price: "₹269", category: "Rice & Rice Products", img: "https://organictattva.com/cdn/shop/files/Sonamasuri_Brown_rice_1Kg_Tilling_4.jpg?v=1765880614" },

  { id: 19, name: "Moong Dal", price: "₹129", category: "Pulses & Dal", img: "https://organictattva.com/cdn/shop/files/1_91fdbc5b-8848-444a-821b-ad276f1e42b6.jpg?v=1765542731" },
  { id: 20, name: "Mix Dal", price: "₹135", category: "Pulses & Dal", img: "https://organictattva.com/cdn/shop/files/Mix_dal_500g_Tilling_4.jpg?v=1765805312" },
  { id: 21, name: "Chana Dal", price: "₹145", category: "Pulses & Dal", img: "https://organictattva.com/cdn/shop/files/Channa_Dal_500g_Tilling_4.jpg?v=1765866476" },
  { id: 22, name: "Urad Dal", price: "₹155", category: "Pulses & Dal", img: "https://organictattva.com/cdn/shop/files/Urad_Dal_White_Split_500g_Tilling_4.jpg?v=1765883145" },
  { id: 23, name: "Red Rajma Dal", price: "₹165", category: "Pulses & Dal", img: "https://organictattva.com/cdn/shop/files/Website-lifestyle-images-red-rajma.jpg?v=1758625997" },
  { id: 24, name: "Kala Chana Dal", price: "₹139", category: "Pulses & Dal", img: "https://organictattva.com/cdn/shop/files/1_de8b8cb7-c9fe-484c-bedc-3bd9d227287a.jpg?v=1761827286" },

  { id: 25, name: "Mustard Oil", price: "₹349", category: "Oil & Ghee", img: "https://organictattva.com/cdn/shop/files/Mustard_Oil-01.jpg?v=1765784713" },
  { id: 26, name: "Coconut Oil", price: "₹699", category: "Oil & Ghee", img: "https://organictattva.com/cdn/shop/files/Coconut_Oil_1_Litre_Tilling_4.jpg?v=1765868047" },
  { id: 27, name: "Groundnut Oil", price: "₹499", category: "Oil & Ghee", img: "https://organictattva.com/cdn/shop/files/3_4.jpg?v=1765544189" },
  { id: 28, name: "Organic Ghee", price: "₹999", category: "Oil & Ghee", img: "https://organictattva.com/cdn/shop/files/1.jpg?v=1760437640" },
  { id: 29, name: "Sesame Oil", price: "₹549", category: "Oil & Ghee", img: "https://organictattva.com/cdn/shop/files/1_ebb4747e-bbe1-4fff-a571-a7f1d88ed318.jpg?v=1761826860" },
  { id: 30, name: "Sunflower Oil", price: "₹459", category: "Oil & Ghee", img: "https://organictattva.com/cdn/shop/files/2.jpg?v=1761823417" },

  { id: 31, name: "Pink Salt", price: "₹80", category: "Salts, Sugar & Jaggery", img: "https://organictattva.com/cdn/shop/files/Himalayan_Pink_Rock_Salt_Granules_500g_Tilling_4.jpg?v=1765862034" },
  { id: 32, name: "Organic Jaggery", price: "₹90", category: "Salts, Sugar & Jaggery", img: "https://organictattva.com/cdn/shop/files/1_1_694dec63-54eb-4eb8-a2c8-c7f36f3051b4.jpg?v=1765542250" },
  { id: 33, name: "Brown Sugar", price: "₹85", category: "Salts, Sugar & Jaggery", img: "https://organictattva.com/cdn/shop/files/Brown_sugar_4.jpg?v=1765865856" },
  { id: 34, name: "Rock Salt", price: "₹58", category: "Salts, Sugar & Jaggery", img: "https://organictattva.com/cdn/shop/files/Himalayan_Rock_Salt_Sendha_Namak_1kg_Tilling_4.jpg?v=1765862312" },
  { id: 35, name: "Organic Sugar", price: "₹149", category: "Salts, Sugar & Jaggery", img: "https://organictattva.com/cdn/shop/files/Sugar_500g_Tilling_4.jpg?v=1765881097" },
  { id: 36, name: "Organic Wild Forest Honey", price: "₹129", category: "Salts, Sugar & Jaggery", img: "https://organictattva.com/cdn/shop/files/1_2_43bcf4bd-68d5-41ed-835d-2a83a640e9af.jpg?v=1761828100" },

  { id: 37, name: "Turmeric Powder", price: "₹120", category: "Spices & Masalas", img: "https://organictattva.com/cdn/shop/files/10101010-min.jpg?v=1765784743" },
  { id: 38, name: "Red Chilli Powder", price: "₹140", category: "Spices & Masalas", img: "https://organictattva.com/cdn/shop/files/Red_Chilli_01-min.jpg?v=1758625554&width=750" },
  { id: 39, name: "Coriander Powder", price: "₹130", category: "Spices & Masalas", img: "https://organictattva.com/cdn/shop/files/Dhniya_Powder_1.3.2.jpg?v=1757929045" },
  { id: 40, name: "Garam Masala", price: "₹150", category: "Spices & Masalas", img: "https://organictattva.com/cdn/shop/files/Garam_masala_01-min.jpg?v=1757917155" },
  { id: 41, name: "Cumin Whole", price: "₹110", category: "Spices & Masalas", img: "https://organictattva.com/cdn/shop/files/Jeera_Powder_1.2.2-min.jpg?v=1765542550" },
  { id: 42, name: "Black Pepper Whole", price: "₹160", category: "Spices & Masalas", img: "https://organictattva.com/cdn/shop/files/Black_Pepper_1.2.3-min.jpg?v=1757920731" },

  { id: 43, name: "Walnuts", price: "₹300", category: "Dry Fruits & Nuts", img: "https://organictattva.com/cdn/shop/files/2_3.jpg?v=1761828397" },
  { id: 44, name: "Almonds", price: "₹280", category: "Dry Fruits & Nuts", img: "https://organictattva.com/cdn/shop/files/2_dc44ee52-ca56-4038-9c27-39ea8aaa3ae1.jpg?v=1761825263" },
  { id: 45, name: "Cashews", price: "₹220", category: "Dry Fruits & Nuts", img: "https://organictattva.com/cdn/shop/files/Cashews_250g_Tilling_4.jpg?v=1765866244" },
  { id: 48, name: "Makhana", price: "₹579", category: "Dry Fruits & Nuts", img: "https://organictattva.com/cdn/shop/files/1_1_ad673d3b-0aa5-44e0-a509-54b17786d567.jpg?v=1761825506" },

  { id: 49, name: "Chia Seeds", price: "₹119", category: "Health Foods", img: "https://organictattva.com/cdn/shop/files/Chia_Seeds_100g_Tilling_4.jpg?v=1765867162" },
  { id: 50, name: "Flax Seeds", price: "₹78", category: "Health Foods", img: "https://organictattva.com/cdn/shop/files/Flax_Seeds_500g_Tilling_4.jpg?v=1765870388" },
  { id: 51, name: "Psyllium Husk", price: "₹149", category: "Health Foods", img: "https://organictattva.com/cdn/shop/files/Psyllium_Husk_100g_tilling_4.jpg?v=1765877502" },
  { id: 52, name: "Quinoa", price: "₹199", category: "Health Foods", img: "https://organictattva.com/cdn/shop/files/Quinoa_tilling_4.jpg?v=1765877806" },
  { id: 53, name: "Foxtail Millet", price: "₹169", category: "Health Foods", img: "https://organictattva.com/cdn/shop/files/Organic_Foxtail_Millet_4.jpg?v=1765870574" },
  { id: 54, name: "Ragi Whole", price: "₹139", category: "Health Foods", img: "https://organictattva.com/cdn/shop/files/Ragi_Whole_500g_tilling_4.jpg?v=1765878519" },

  { id: 55, name: "Filter Coffee", price: "₹249", category: "Teas & Coffee", img: "https://organictattva.com/cdn/shop/files/Filter_Coffee_200g_Granules_Tilling_4.jpg?v=1765870185" },
  { id: 56, name: "Green Tea", price: "₹269", category: "Teas & Coffee", img: "https://organictattva.com/cdn/shop/files/Green_Tea_20_teabags_tillling_4_21361b70-c25c-4534-8965-fe53f1385269.jpg?v=1765874239" },
  { id: 57, name: "Tulsi Lemon Tea", price: "₹399", category: "Teas & Coffee", img: "https://organictattva.com/cdn/shop/files/Tulsi_Lemon_Tea_20_Tea_Bags_tillling_4.jpg?v=1765882332" },
  { id: 58, name: "Tulsi Ginger Tea", price: "₹229", category: "Teas & Coffee", img: "https://organictattva.com/cdn/shop/files/Tulsi_Ginger_Tea_20_teabags_tillling_4.jpg?v=1765881865" },
  { id: 59, name: "Black Tea", price: "₹189", category: "Teas & Coffee", img: "https://organictattva.com/cdn/shop/files/CTC_Tea_200g_tillling_4_6c181ce9-03eb-48ab-8ca6-c09fd8c23ff3.jpg?v=1765864398" },
  { id: 60, name: "Tulsi Masala Tea", price: "₹299", category: "Teas & Coffee", img: "https://organictattva.com/cdn/shop/files/Tulsi_Masala_Tea_20_TB_tillling_4.jpg?v=1765882510" }
].map(p => ({
    ...p,
    rating: generateRating(p.id) // ⭐ rating added to ALL products
  }));

  const filtered = category
    ? products.filter(p => p.category.toLowerCase() === category.toLowerCase())
    : products;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`text-yellow-400 ${i > rating ? "opacity-30" : ""}`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filtered.map(item => (
          <div
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
            className="bg-white rounded-2xl shadow hover:shadow-xl cursor-pointer"
          >
            <img src={item.img} className="w-full h-80 object-cover" alt={item.name} />

            <div className="p-5 text-center">
              <h3 className="font-semibold text-lg">{item.name}</h3>

              <p className="mb-2 font-bold">₹{item.price}</p>

              <div className="flex justify-center gap-2 text-xl mb-3">
                {renderStars(item.rating)}
                <span className="text-sm font-semibold">
                  {item.rating}
                </span>
              </div>

              <button className="w-full bg-green-700 text-white py-3 rounded-lg">
                ADD TO CART
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

