import { useEffect, useState } from "react";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setProducts(JSON.parse(localStorage.getItem("products")) || []);
    setOrders(JSON.parse(localStorage.getItem("orders")) || []);
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
  }, []);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  const lowStock = products.filter((p) => p.stock < 10);

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-4 gap-6">
        <Card title="Products" value={products.length} />
        <Card title="Orders" value={orders.length} />
        <Card title="Users" value={users.length} />
        <Card title="Revenue (₹)" value={totalRevenue} />
      </div>

      {lowStock.length > 0 && (
        <div className="mt-8 bg-red-100 p-4 rounded">
          <h3 className="font-bold">Low Stock Alert</h3>
          {lowStock.map((p) => (
            <p key={p.id}>{p.name} is low on stock!</p>
          ))}
        </div>
      )}
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-5 rounded shadow">
      <h3 className="text-gray-500">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}