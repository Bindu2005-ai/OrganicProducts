import { useState, useEffect } from "react";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
    setProducts(JSON.parse(localStorage.getItem("products")) || []);
  }, []);

  const createOrder = (productId) => {
    const product = products.find(p => p.id === productId);

    const newOrder = {
      id: Date.now(),
      productName: product.name,
      quantity: 1,
      total: product.price,
      status: "Pending"
    };

    const updated = [...orders, newOrder];
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const updateStatus = (id, status) => {
    const updated = orders.map(order =>
      order.id === id ? { ...order, status } : order
    );
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Orders</h2>

      <div className="space-y-3">
        {orders.map(order => (
          <div key={order.id} className="bg-white p-4 rounded shadow">
            <p>{order.productName}</p>
            <p>Total: ₹{order.total}</p>

            <select
              value={order.status}
              onChange={(e) =>
                updateStatus(order.id, e.target.value)
              }
            >
              <option>Pending</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}