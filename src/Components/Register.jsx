import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage('All fields are required');
      return;
    }

    // Save user (demo only)
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userPassword', password);

    setMessage('Registration successful! Redirecting to login...');

    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 shadow rounded w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4">Register</h2>

        {message && (
          <p className="mb-3 text-center text-green-600">{message}</p>
        )}

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
}
