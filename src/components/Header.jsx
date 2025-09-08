import React from "react";
import { Link } from "react-router-dom";

export default function Header({ cartCount }) {
  return (
    <header className="bg-amber-50 border-b border-amber-200 shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo et nom de la boutique */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-amber-500 rounded-full p-2">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6 text-white" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
            </div>
            <span className="text-amber-800 font-bold text-xl">Miel & Nature</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className="text-amber-700 hover:text-amber-500 font-medium transition-colors duration-200"
            >
              Accueil
            </Link>
            <Link 
              to="/products" 
              className="text-amber-700 hover:text-amber-500 font-medium transition-colors duration-200"
            >
              Nos Miels
            </Link>
            <Link 
              to="/about" 
              className="text-amber-700 hover:text-amber-500 font-medium transition-colors duration-200"
            >
              Notre Histoire
            </Link>
            <Link 
              to="/contact" 
              className="text-amber-700 hover:text-amber-500 font-medium transition-colors duration-200"
            >
              Contact
            </Link>
          </nav>

          {/* Panier et compte utilisateur */}
          <div className="flex items-center space-x-4">
            <button className="text-amber-700 hover:text-amber-500">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                />
              </svg>
            </button>
            
            <Link to="/cart" className="relative">
              <div className="flex items-center  bg-amber-100 rounded-full p-2 hover:bg-amber-200 transition-colors duration-200">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-6 w-6 text-amber-700" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.35 5.4a1 1 0 00.98 1.2h10.74a1 1 0 00.98-1.2L17 13M9 21h6M9 21a2 2 0 11-4 0M15 21a2 2 0 104 0" 
                  />
                </svg>
                
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </div>
            </Link>
            
            {/* Menu mobile */}
            <button className="md:hidden text-amber-700">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Navigation mobile (optionnel) */}
        <div className="md:hidden mt-4 pb-2">
          <div className="flex justify-around">
            <Link to="/" className="text-amber-700 text-sm">Accueil</Link>
            <Link to="/products" className="text-amber-700 text-sm">Produits</Link>
            <Link to="/about" className="text-amber-700 text-sm">À propos</Link>
            <Link to="/contact" className="text-amber-700 text-sm">Contact</Link>
          </div>
        </div>
      </div>
    </header>
  );
}