import React from 'react';
import HomePage from './Components/HomePage';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import LoginPage from './Components/LoginPage';
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/LoginPage" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </>


  );
};

export default App;
