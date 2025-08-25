import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 text-yellow-400 mb-4">
              <Dumbbell size={24} />
              <span className="text-xl font-bold">Power Gym Pita</span>
            </div>
            <p className="text-gray-300 mb-4">
              Votre salle de sport à Pita dédiée à votre bien-être et votre forme physique.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-yellow-400 transition-colors">Accueil</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-yellow-400 transition-colors">À Propos</Link></li>
              <li><Link to="/programs" className="text-gray-300 hover:text-yellow-400 transition-colors">Programmes</Link></li>
              <li><Link to="/motivation-test" className="text-gray-300 hover:text-yellow-400 transition-colors">Test Motivation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-4">Services</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-300">Musculation</span></li>
              <li><span className="text-gray-300">Cardio</span></li>
              <li><span className="text-gray-300">Yoga</span></li>
              <li><span className="text-gray-300">Coaching Personnel</span></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-yellow-400 mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin size={16} />
                <span>Pita, Guinée</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone size={16} />
                <span>+224 xxx xxx xxx</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail size={16} />
                <span>contact@powergympita.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-gray-400">
          <p>&copy; 2024 Power Gym Pita. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;