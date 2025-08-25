import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Dumbbell, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="bg-black text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 text-yellow-400 hover:text-yellow-300 transition-colors">
            <Dumbbell size={32} />
            <span className="text-xl font-bold">Power Gym Pita</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="hover:text-yellow-400 transition-colors">Accueil</Link>
            <Link to="/about" className="hover:text-yellow-400 transition-colors">À Propos</Link>
            <Link to="/programs" className="hover:text-yellow-400 transition-colors">Programmes</Link>
            <Link to="/gallery" className="hover:text-yellow-400 transition-colors">Galerie</Link>
            <Link to="/motivation-test" className="hover:text-yellow-400 transition-colors">Test Motivation</Link>
            <Link to="/testimonials" className="hover:text-yellow-400 transition-colors">Témoignages</Link>
            <Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/member" className="flex items-center space-x-2 text-yellow-400 hover:text-yellow-300 transition-colors">
                  <User size={20} />
                  <span>{user?.name}</span>
                </Link>
                <button
                  onClick={logout}
                  className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors"
                >
                  <LogOut size={20} />
                  <span>Déconnexion</span>
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
              >
                Connexion
              </Link>
            )}
          </div>

          <button className="md:hidden" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>Accueil</Link>
              <Link to="/about" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>À Propos</Link>
              <Link to="/programs" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>Programmes</Link>
              <Link to="/gallery" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>Galerie</Link>
              <Link to="/motivation-test" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>Test Motivation</Link>
              <Link to="/testimonials" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>Témoignages</Link>
              <Link to="/contact" className="hover:text-yellow-400 transition-colors" onClick={toggleMenu}>Contact</Link>
              {isAuthenticated ? (
                <div className="flex flex-col space-y-2 pt-2">
                  <Link to="/member" className="text-yellow-400" onClick={toggleMenu}>Mon Espace</Link>
                  <button onClick={() => { logout(); toggleMenu(); }} className="text-red-400 text-left">Déconnexion</button>
                </div>
              ) : (
                <Link to="/auth" className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors inline-block" onClick={toggleMenu}>
                  Connexion
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;