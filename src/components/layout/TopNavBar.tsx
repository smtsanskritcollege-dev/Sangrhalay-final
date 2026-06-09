import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Library, Menu, Search, X } from 'lucide-react';

export default function TopNavBar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Manuscripts', path: '/manuscripts' },
    { name: 'Books', path: '/books' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-surface border-b border-border-subtle transition-colors duration-200">
      <div className="flex justify-between items-center w-full px-5 md:px-16 max-w-7xl mx-auto h-20">
        
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2 lg:gap-3 group" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="w-10 h-10 lg:w-12 lg:h-12 bg-heritage-burgundy rounded-full flex flex-shrink-0 items-center justify-center text-on-primary">
            <Library className="w-6 h-6 group-hover:scale-105 transition-transform" strokeWidth={1.5} />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm lg:text-xl font-bold text-heritage-burgundy leading-tight">
              Seth Shri Surajmal Taparia
            </span>
            <span className="font-display text-xs lg:text-sm font-semibold text-on-surface-variant uppercase tracking-widest">
              E-Granthalay
            </span>
          </div>
        </Link>
        
        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-8 h-full">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`h-full flex items-center px-2 font-display text-sm font-medium transition-colors duration-200 ${
                  isActive 
                    ? 'text-heritage-burgundy border-b-[3px] border-heritage-burgundy font-bold pt-[3px]' 
                    : 'text-on-surface-variant hover:text-heritage-burgundy border-b-[3px] border-transparent pt-[3px]'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        
        {/* Trailing Action */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center relative gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Search archive..." 
                className="pl-10 pr-4 py-2 bg-surface-container-lowest border border-border-subtle rounded-full text-sm focus:outline-none focus:border-heritage-burgundy w-56 lg:w-64 transition-all"
              />
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-on-surface-variant p-2 hover:bg-surface-container rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-surface absolute top-full left-0 w-full border-b border-border-subtle shadow-lg flex flex-col z-40">
          <div className="flex flex-col p-5 gap-4">
            <div className="flex items-center relative w-full mb-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input 
                type="text" 
                placeholder="Search archive..." 
                className="pl-10 pr-4 py-3 w-full bg-surface-container-lowest border border-border-subtle rounded-lg text-sm focus:outline-none focus:border-heritage-burgundy transition-colors"
              />
            </div>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center font-display text-lg py-3 border-b border-border-subtle last:border-0 ${
                    isActive 
                      ? 'text-heritage-burgundy font-bold' 
                      : 'text-on-surface-variant'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
