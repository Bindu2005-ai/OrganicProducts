import React from 'react';
import { Link } from 'react-router-dom';

const RegistrationPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="bg-white text-center p-6 sm:p-8 md:p-10 rounded-lg shadow-xl w-full max-w-md md:max-w-xl transition-all duration-300">
        
     
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-[#5c2e0e]">
          Tattva Life
        </h1>

     
        <p className="text-base sm:text-lg md:text-xl font-medium mb-6 text-[#556B2F] leading-relaxed">
          The Organic Tattva Loyalty Programme<br />
          Come be a part of my family with our loyalty programme.
        </p>

      
        <Link to="/RegisterPage">
          <button
            className="w-full sm:w-auto bg-[#5c2e0e] hover:bg-[#4a240a] text-white text-lg font-semibold py-3 px-6 rounded transition duration-300 mb-6"
            onClick={() => alert('Registration process goes here')}
          >
            Register Now!
          </button>
        </Link>

      
        <p className="text-sm sm:text-base text-[#5c2e0e] leading-relaxed">
          It’s absolutely free! And then, sit back and enjoy<br />
          the perks of being a loyal customer.
        </p>
      </div>
    </div>
  );
};

export default RegistrationPage;
