import React from 'react';
import HomePage from './Components/HomePage';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from './Components/LoginPage';
import Register from './Components/Register';
import RegistrationPage from './Components/RegistrationPage';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/LoginPage" element={<LoginPage />} />
        <Route path="/RegistrationPage" element={<RegistrationPage />} />
        <Route path="/RegisterPage" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;