import { useState, useEffect } from "react";

export default function AdminDashboard() {
  // ================== STATE ==================
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [errors, setErrors] = useState({});

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    stock: "",
  });

  // ================== LOAD FROM LOCAL STORAGE ==================
  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // Default products (first time)
      setProducts([
        { id: 1, name: "Organic Toor Dal", price: 180, stock: 50 },
        { id: 2, name: "Organic Basmati Rice", price: 220, stock: 30 },
      ]);
    }
  }, []);

  // ================== SAVE TO LOCAL STORAGE ==================
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // ================== GENERATE UNIQUE ID ==================
  const generateId = () => {
    return products.length > 0
      ? Math.max(...products.map((p) => p.id)) + 1
      : 1;
  };

  // ================== ADD / EDIT PRODUCT ==================
  const handleAddOrEditProduct = () => {
    let newErrors = {};

    if (!newProduct.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!newProduct.price || Number(newProduct.price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    if (!newProduct.stock || Number(newProduct.stock) < 0) {
      newErrors.stock = "Stock cannot be negative";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const productData = {
      id: editingId ? editingId : generateId(),
      name: newProduct.name,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock),
    };

    if (editingId) {
      setProducts(
        products.map((p) => (p.id === editingId ? productData : p))
      );
    } else {
      setProducts([...products, productData]);
    }

    resetForm();
  };

  // ================== DELETE ==================
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((product) => product.id !== id));
    }
  };

  // ================== RESET FORM ==================
  const resetForm = () => {
    setNewProduct({ name: "", price: "", stock: "" });
    setEditingId(null);
    setErrors({});
    setShowModal(false);
  };

  // ================== SEARCH FILTER ==================
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // ================== STATS ==================
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white p-5">
        <h1 className="text-2xl font-bold mb-8">Organic Tattva Admin</h1>
        <ul className="space-y-4">
          <li className="hover:bg-green-600 p-2 rounded cursor-pointer">
            Dashboard
          </li>
          <li className="hover:bg-green-600 p-2 rounded cursor-pointer">
            Products
          </li>
          <li className="hover:bg-green-600 p-2 rounded cursor-pointer">
            Orders
          </li>
          <li className="hover:bg-green-600 p-2 rounded cursor-pointer">
            Users
          </li>
        </ul>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Dashboard</h2>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Search product..."
              className="border p-2 rounded"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              onClick={() => setShowModal(true)}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              + Add Product
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-5 rounded shadow">
            <h3 className="text-gray-500">Total Products</h3>
            <p className="text-2xl font-bold">{products.length}</p>
          </div>

          <div className="bg-white p-5 rounded shadow">
            <h3 className="text-gray-500">Total Stock</h3>
            <p className="text-2xl font-bold">{totalStock}</p>
          </div>

          <div className="bg-white p-5 rounded shadow">
            <h3 className="text-gray-500">Total Users</h3>
            <p className="text-2xl font-bold">89</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded shadow p-5">
          <h3 className="text-xl font-semibold mb-4">Product List</h3>

          <table className="w-full text-left table-auto">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-2">ID</th>
                <th className="p-2">Name</th>
                <th className="p-2">Price (₹)</th>
                <th className="p-2">Stock</th>
                <th className="p-2 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="p-2">{product.id}</td>
                  <td className="p-2">{product.name}</td>
                  <td className="p-2">{product.price}</td>
                  <td className="p-2">{product.stock}</td>
                  <td className="p-2 text-center space-x-2">
                    <button
                      onClick={() => {
                        setEditingId(product.id);
                        setNewProduct(product);
                        setShowModal(true);
                      }}
                      className="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white p-6 rounded shadow w-96">
              <h3 className="text-xl font-bold mb-4">
                {editingId ? "Edit Product" : "Add New Product"}
              </h3>

              <input
                type="text"
                placeholder="Product Name"
                className="w-full border p-2 mb-1 rounded"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
              />
              {errors.name && (
                <p className="text-red-500 text-sm mb-2">{errors.name}</p>
              )}

              <input
                type="number"
                placeholder="Price"
                className="w-full border p-2 mb-1 rounded"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, price: e.target.value })
                }
              />
              {errors.price && (
                <p className="text-red-500 text-sm mb-2">{errors.price}</p>
              )}

              <input
                type="number"
                placeholder="Stock"
                className="w-full border p-2 mb-1 rounded"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, stock: e.target.value })
                }
              />
              {errors.stock && (
                <p className="text-red-500 text-sm mb-2">{errors.stock}</p>
              )}

              <div className="flex justify-end space-x-3 mt-4">
                <button
                  onClick={resetForm}
                  className="px-4 py-2 border rounded"
                >
                  Cancel
                </button>

                <button
                  onClick={handleAddOrEditProduct}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  {editingId ? "Update" : "Add"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}