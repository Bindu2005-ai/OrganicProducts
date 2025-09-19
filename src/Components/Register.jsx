import { useState } from 'react';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccessMessage('Registration Successful!');
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-green-100 via-green-200 to-green-300 px-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-2xl flex flex-col md:flex-row overflow-hidden">
        <div className="md:w-1/2 p-6 bg-green-700 text-white flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-2">Organic Market</h2>
          <p className="text-sm">
            Join our community of eco-conscious customers. Sign up to receive the freshest organic produce, updates, and special offers directly to your inbox.
          </p>
        </div>
        <form 
          onSubmit={handleSubmit} 
          className="md:w-1/2 p-6"
        >
          <h3 className="text-xl font-semibold mb-4 text-green-700">Create an Account</h3>
          {successMessage && (
            <div className="mb-4 p-3 bg-green-100 text-green-800 border border-green-400 rounded">
              {successMessage}
            </div>
          )}

          <div className="mb-4">
            <label className="block mb-1 text-gray-700">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Your full name"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-1 text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="example@organic.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block mb-1 text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Create a secure password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
