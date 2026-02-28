import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // Base64 image
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!email || !password || !mobile || !image) {
      setMessage('All fields are required');
      return;
    }

    // Save user (demo only)
    localStorage.setItem('userEmail', email);
    localStorage.setItem('userPassword', password);
    localStorage.setItem('userMobile', mobile);
    localStorage.setItem('userImage', image);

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
          className="w-full border p-2 mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Mobile Number"
          className="w-full border p-2 mb-3"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          className="w-full border p-2 mb-4"
          onChange={handleImageChange}
        />

        {image && (
          <img
            src={image}
            alt="Preview"
            className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
          />
        )}

        <button className="w-full bg-green-600 text-white py-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
}