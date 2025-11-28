import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-brand-500 p-1.5 rounded-lg">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">EduPublish</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering the next generation through high-quality, culturally relevant curriculum resources for Pre-Primary and Primary education.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-brand-400 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/catalog" className="text-gray-400 hover:text-brand-400 transition-colors">Book Catalog</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-400 transition-colors">Distributor Login</a></li>
            </ul>
          </div>

          {/* Subjects */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Curriculum</h3>
            <ul className="space-y-2">
              <li><Link to="/catalog" className="text-gray-400 hover:text-brand-400 transition-colors">Mathematics</Link></li>
              <li><Link to="/catalog" className="text-gray-400 hover:text-brand-400 transition-colors">English Series</Link></li>
              <li><Link to="/catalog" className="text-gray-400 hover:text-brand-400 transition-colors">Urdu Qaida</Link></li>
              <li><Link to="/catalog" className="text-gray-400 hover:text-brand-400 transition-colors">Science Projects</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 text-brand-500 flex-shrink-0" />
                <span>123 Education Lane, Knowledge City, 54000</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="h-5 w-5 text-brand-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="h-5 w-5 text-brand-500 flex-shrink-0" />
                <span>contact@edupublish.com</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-brand-500 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-500 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand-500 transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} EduPublish. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};