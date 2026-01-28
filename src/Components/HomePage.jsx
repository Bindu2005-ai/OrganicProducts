import { FaUser, FaHeart, FaShoppingCart, FaBars } from 'react-icons/fa';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import Categories from './Categories';
import Video from './Video';
import CartDrawer from './CartDrawer';
import Bestseller from './BestSeller';
import WhyChooseOrganicTattva from './WhyChooseOrganicTattva';
import DailyEssentialsCombos from './DailyEssentialsCombos';
import CustomerSlider from './CustomerSlider';
import Recipes from './Recipes';
import Certifications from './Certifications';

function ZoomIcon({ icon: Icon, name, zoomedIcon, onTouch }) {
  const isZoomed = zoomedIcon === name;

  return (
    <div
      onClick={() => onTouch(name)}
      className={`transition-transform duration-300 cursor-pointer ${isZoomed ? 'scale-125' : ''
        }`}
    >
      <Icon />
    </div>
  );
}

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [zoomedIcon, setZoomedIcon] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleIconTouch = (iconName) => {
    setZoomedIcon(iconName);
    setTimeout(() => setZoomedIcon(null), 300);
  };

  return (
    <>
      {/* HEADER */}
      <header className="bg-white shadow-md px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          {/* LOGO */}
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="Organic Tattva Logo" className="h-16" />
            <h1 className="text-xl sm:text-2xl font-bold text-brown-700">
              organic tattva
            </h1>
          </div>

          {/* SEARCH */}
          <div className="w-full md:w-1/2">
            <input
              type="text"
              placeholder="Search for products"
              className="w-full px-4 py-2 border rounded-full focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* ICONS */}
          <div className="flex items-center space-x-4 text-xl">
            <div className="hidden md:flex space-x-4">
              <Link to="/login">
                <ZoomIcon icon={FaUser} name="user" zoomedIcon={zoomedIcon} onTouch={handleIconTouch} />
              </Link>

              <ZoomIcon icon={FaHeart} name="heart" zoomedIcon={zoomedIcon} onTouch={handleIconTouch} />

              <div
                onClick={() => {
                  handleIconTouch('cart');
                  setIsCartOpen(true);
                }}
                className="relative cursor-pointer"
              >
                <FaShoppingCart />
                <span className="absolute -top-2 -right-2 text-xs bg-red-600 text-white px-1 rounded-full">
                  0
                </span>
              </div>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <FaBars />
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="mt-4 md:hidden flex flex-col gap-3">
            <Link to="/login">Account</Link>
            <span>Wishlist</span>
            <span onClick={() => setIsCartOpen(true)}>Cart</span>
            <Link to="/menu">Shop All Products</Link> {/* ✅ Mobile menu link to Menu.jsx */}
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="px-4">
        <Categories />
        <Video />
        <Bestseller />
        <WhyChooseOrganicTattva />
        <DailyEssentialsCombos />
        <CustomerSlider/>
        <Recipes/>
        <Certifications/>

        <div className="text-center my-10">
          <Link
            to="/menu"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Shop All Products
          </Link>
        </div>
      </main>

      {/* CART DRAWER */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}