import { FaHeart, FaShoppingCart, FaBars } from 'react-icons/fa';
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
      {/* Header */}
      <header className="bg-white shadow-md px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img src="/logo.png" alt="Organic Tattva Logo" className="h-16" />
            <h1 className="text-xl sm:text-2xl font-bold text-brown-700">
              organic tattva
            </h1>
          </div>

          {/* Tagline */}
          <div className="flex items-center space-x-3">
            <h1 className="text-xl sm:text-2xl font-bold text-brown-700 text-shadow-amber-500">
              "Organic the smart choice for a better tomorrow"
            </h1>
          </div>

          {/* Desktop Icons / Login Button */}
          <div className="flex items-center space-x-4 text-xl">
            <div className="hidden md:flex items-center space-x-4">
              {/* ✅ Login Button */}
              <Link to="/login">
                <button className="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 transition">
                  Login
                </button>
              </Link>

              {/* Wishlist */}
              <ZoomIcon icon={FaHeart} name="heart" zoomedIcon={zoomedIcon} onTouch={handleIconTouch} />

              {/* Cart */}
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

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <FaBars />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 md:hidden flex flex-col gap-3">
            <Link to="/login">
              <button className="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 transition">
                Login
              </button>
            </Link>
            <span>Wishlist</span>
            <span onClick={() => setIsCartOpen(true)}>Cart</span>
            <Link to="/menu">Shop All Products</Link> {/* ✅ Mobile menu link to Menu.jsx */}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="px-4">
        <Categories />
        <Video />
        <Bestseller />
        <WhyChooseOrganicTattva />
        <DailyEssentialsCombos />
        <CustomerSlider />
        <Recipes />
        <Certifications />

        <div className="text-center my-10">
          <Link
            to="/menu"
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Shop All Products
          </Link>
        </div>
      </main>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
