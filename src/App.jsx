import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./Components/HomePage";
import LoginPage from "./Components/LoginPage";
import Register from "./Components/Register";
import ProductDetails from "./Components/ProductDetails";
import Menu from "./Components/menu";
import Recipes from "./Components/Recipes";
import RecipesPage from "./Components/RecipesPage";
import AdminDashboard from "./Components/AdminDashboard"; 
import Dashboard from "./Components/Dashboard";
import Orders from "./Components/Orders"; 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product" element={<ProductDetails />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/recipes/:id" element={<RecipesPage />} />      
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/dash" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />

      </Routes>
    </BrowserRouter>
  );
}
