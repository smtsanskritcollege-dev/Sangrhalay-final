import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TopNavBar from './components/layout/TopNavBar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Archive from './pages/Archive';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans text-on-surface">
        <TopNavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/manuscripts" element={<Archive filterType="manuscript" />} />
          <Route path="/books" element={<Archive filterType="book" />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
