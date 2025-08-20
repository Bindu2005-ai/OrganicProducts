import React from 'react';

export default function LoginPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 sm:px-6 md:px-12"
      style={{
        backgroundImage: `url('Login.png')`,
      }}
    >
      <div className="bg-green-100/50 p-6 sm:p-8 md:p-12 rounded-xl shadow-lg w-full max-w-sm sm:max-w-md md:max-w-lg backdrop-blur-sm">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center text-green-800">
          Login to Organic Tattva
        </h2>

        <form className="space-y-5">

          <div>
            <label className="block text-sm sm:text-base md:text-lg text-gray-700 font-semibold mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="you@example.com"
            />
          </div>


          <div>
            <label className="block text-sm sm:text-base md:text-lg text-gray-700 font-semibold mb-1">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              placeholder="••••••••"
            />
          </div>


          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-300 text-lg"
          >
            Login
          </button>
        </form>


        <p className="mt-6 text-sm sm:text-base text-center text-gray-700">
          Don't have an account?{' '}
          <a href="#" className="text-green-700 font-semibold hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
