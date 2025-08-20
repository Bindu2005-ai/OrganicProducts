import React from 'react';

const RegistrationPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-300 px-4 py-10">
      <div className="bg-white text-center p-6 md:p-10 rounded-lg shadow-lg max-w-xl w-full">
      
        <h1
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ color: '#5c2e0e' }} 
        >
          Tattva Life
        </h1>
        <p
          className="text-lg md:text-xl font-semibold mb-6"
          style={{ color: '#556B2F' }} 
        >
          The Organic Tattva Loyalty Programme<br />
          Come be a part of my family with our loyalty programme.
        </p>
        <button
          className="text-white text-lg font-semibold py-3 px-6 rounded mb-6 transition duration-300 w-full md:w-auto"
          style={{ backgroundColor: '#5c2e0e' }}
          onClick={() => alert('Registration process goes here')}
        >
          Register Now!
        </button>
        <p
          className="text-sm md:text-base"
          style={{ color: '#5c2e0e' }} 
        >
          It’s absolutely free! And then, sit back and enjoy<br />
          the perks of being a loyal customer.
        </p>
      </div>
    </div>
  );
};

export default RegistrationPage;
