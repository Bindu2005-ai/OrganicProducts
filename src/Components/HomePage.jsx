import { FaUser, FaHeart, FaShoppingCart, FaBars } from 'react-icons/fa';
import { useState } from 'react';
import Categories from './Categories';
import Video from './video';
import RegistrationPage from './RegistrationPage'

import {Link} from 'react-router-dom'

function ZoomIcon({ icon: Icon, name, zoomedIcon, onTouch }) {
  const isZoomed = zoomedIcon === name;

  return (
    <div
      onClick={() => onTouch(name)}
      onTouchStart={() => onTouch(name)}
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

  const handleIconTouch = (iconName) => {
    setZoomedIcon(iconName);
    setTimeout(() => setZoomedIcon(null), 300);
  };

  return (
    <>
  
      <header className="bg-white shadow-md px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-3">
            <img src="logo.png" alt="Organic Tattva Logo" className="h-16 w-auto" />
            <h1 className="text-xl sm:text-2xl font-bold text-brown-700">organic tattva</h1>
          </div>
          <div className="w-full md:w-1/2">
            <input
              type="text"
              placeholder="Search for products"
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div className="flex justify-end md:justify-start items-center space-x-4 text-brown-700 text-xl">
            <div className="hidden md:flex items-center space-x-4">
    
             <Link to="/LoginPage">
               <ZoomIcon
                icon={FaUser}
                name="user"
                zoomedIcon={zoomedIcon}
                onTouch={handleIconTouch}
              />
              </Link>

              <ZoomIcon
                icon={FaHeart}
                name="heart"
                zoomedIcon={zoomedIcon}
                onTouch={handleIconTouch}
              />
              <div
                onClick={() => handleIconTouch('cart')}
                onTouchStart={() => handleIconTouch('cart')}
                className={`relative cursor-pointer transition-transform duration-300 ${zoomedIcon === 'cart' ? 'scale-125' : ''
                  }`}
              >
                <FaShoppingCart />
                <span className="absolute -top-2 -right-2 text-xs bg-red-600 text-white px-1 rounded-full">
                  0
                </span>
              </div>
            </div>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-xl">
                <FaBars />
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="mt-4 md:hidden flex flex-col space-y-3 text-brown-700 text-lg">
            <div className="flex items-center space-x-2">
              <FaUser />
              <span>Account</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaHeart />
              <span>Wishlist</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaShoppingCart />
              <span>Cart (0)</span>
            </div>
          </div>
        )}
      </header>

      <main>
        <Categories />
        <Video />
        <RegistrationPage/>
        
      </main>
    </>
  );
}
