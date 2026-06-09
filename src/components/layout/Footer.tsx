import React from 'react';
import { Link } from 'react-router-dom';
import { Library } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest border-t border-border-subtle mt-auto">
      <div className="w-full py-12 px-5 md:px-16 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
        
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <Library className="text-heritage-burgundy w-5 h-5" strokeWidth={1.5} />
            <span className="font-display text-xl font-bold text-heritage-burgundy text-center md:text-left">Seth Shri Surajmal Taparia E-Granthalay</span>
          </div>
          <p className="font-sans text-sm text-on-surface-variant">
            © 2024 Seth Shri Surajmal Taparia E-Granthalay. All rights reserved.
          </p>
        </div>
        
        <nav className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4">
          <Link to="#" className="font-display text-sm font-medium text-on-surface-variant hover:text-heritage-burgundy hover:underline decoration-heritage-burgundy underline-offset-4 transition-all">Privacy Policy</Link>
          <Link to="#" className="font-display text-sm font-medium text-on-surface-variant hover:text-heritage-burgundy hover:underline decoration-heritage-burgundy underline-offset-4 transition-all">Terms of Service</Link>
          <Link to="#" className="font-display text-sm font-medium text-on-surface-variant hover:text-heritage-burgundy hover:underline decoration-heritage-burgundy underline-offset-4 transition-all">Archive Guidelines</Link>
          <Link to="#" className="font-display text-sm font-medium text-on-surface-variant hover:text-heritage-burgundy hover:underline decoration-heritage-burgundy underline-offset-4 transition-all">Contact Us</Link>
        </nav>
      </div>
    </footer>
  );
}
