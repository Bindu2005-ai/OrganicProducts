import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "NATURAL TATTVA A2 Cow Ghee",
    price: "₹1,099.00",
    rating: 4.5,
    image: "ghee.png",
    description: "Pure A2 cow ghee made from grass-fed cows. Perfect for daily use.",
  },
  {
    id: 2,
    name: "Organic Cold Pressed Mustard Oil",
    price: "₹349.00",
    rating: 4.6,
    image: "mustard.png",
    description: "100% organic cold-pressed mustard oil for healthy cooking.",
  },
  {
    id: 3,
    name: "NATURAL TATTVA Makhana",
    price: "₹579.00",
    rating: 4.5,
    image: "https://organictattva.com/cdn/shop/files/1_1_ad673d3b-0aa5-44e0-a509-54b17786d567.jpg?v=1761825506.png",
    description: "Crunchy and healthy makhana, perfect for snacks and desserts.",
  },
  {
    id: 4,
    name: "Organic Arhar (Tur) Dal",
    price: "₹185.00",
    rating: 4.6,
    image: "dal.png",
    description: "Premium organic Arhar dal, rich in protein and nutrients.",
  },
];

export default function Bestseller() {
  const navigate = useNavigate();

  const handleClick = (product) => {
    navigate("/product", { state: { product } });
  };

  return (
    <section className="px-6 py-12 bg-white">
      {/* TITLE */}
      <h2 className="text-3xl font-bold text-center text-brown-700 mb-10">
        Bestseller
      </h2>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl shadow-sm hover:shadow-lg transition bg-white cursor-pointer"
            onClick={() => handleClick(product)}
          >
            {/* IMAGE */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-69 object-cover rounded-t-xl"
            />

            {/* CONTENT */}
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2">
                {product.name}
              </h3>

              <p className="text-gray-600 mb-2">
                From <span className="font-semibold">{product.price}</span>
              </p>

              {/* RATING */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-sm ${
                      i < Math.floor(product.rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm ml-1">{product.rating}</span>
              </div>

              {/* BUTTON */}
              <button className="w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 transition">
                ADD TO CART
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
