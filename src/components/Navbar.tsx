
// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Menu, X, ShoppingCart, BookOpen } from 'lucide-react';
// import { Button } from './Button';

// export const Navbar: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const location = useLocation();

//   const navLinks = [
//     { name: 'Home', path: '/' },
//     { name: 'About', path: '/about' },
//     { name: 'Catalog', path: '/catalog' },
//     { name: 'SSP', path: '/ssp' },
//     { name: 'MMT', path: '/mmt' },
//     { name: 'Contact', path: '/contact' },
//   ];

//   const isActive = (path: string) => location.pathname === path;

//   return (
//     <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-20">
          
//           {/* Logo */}
//           <div className="flex items-center">
//             <Link to="/" className="flex-shrink-0 flex items-center gap-2">
//               <div className="bg-brand-600 p-2 rounded-lg">
//                 <BookOpen className="h-6 w-6 text-white" />
//               </div>
//               <span className="font-bold text-2xl text-gray-900 tracking-tight">
//                 Edu<span className="text-brand-600">Publish</span>
//               </span>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex md:items-center md:space-x-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
//                   isActive(link.path)
//                     ? 'text-brand-600 bg-brand-50'
//                     : 'text-gray-600 hover:text-brand-600 hover:bg-gray-50'
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}
            
//             <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200">
//               <button className="text-gray-500 hover:text-brand-600 relative">
//                 <ShoppingCart className="h-6 w-6" />
//                 <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
//                   0
//                 </span>
//               </button>
//               <Button variant="primary" size="sm">Partner Portal</Button>
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="flex items-center md:hidden">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
//             >
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white border-t border-gray-100">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.path}
//                 to={link.path}
//                 onClick={() => setIsMenuOpen(false)}
//                 className={`block px-3 py-2 rounded-md text-base font-medium ${
//                   isActive(link.path)
//                     ? 'text-brand-600 bg-brand-50'
//                     : 'text-gray-600 hover:text-brand-600 hover:bg-gray-50'
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}
//             <div className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3">
//                <Button variant="outline" fullWidth icon={<ShoppingCart className="w-4 h-4 mr-2"/>}>
//                   View Cart (0)
//                </Button>
//                <Button variant="primary" fullWidth>Partner Login</Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };






import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, BookOpen, Sun, Moon } from 'lucide-react';
import { Button } from './Button';
import { useTheme } from '../ThemeContext';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Catalog', path: '/catalog' },
    { name: 'SSP', path: '/ssp' },
    { name: 'MMT', path: '/mmt' },
    { name: 'Contact', path: '/contact' },
    { name: 'Blog', path: '/blog' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 border-b border-gray-100 dark:border-gray-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-brand-600 p-2 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-2xl text-gray-900 dark:text-white tracking-tight">
                Edu<span className="text-brand-600 dark:text-brand-400">Publish</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700">
              <button 
                onClick={toggleTheme}
                className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </button>

              <button className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 relative">
                <ShoppingCart className="h-6 w-6" />
                <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </button>
              <Button variant="primary" size="sm">Partner Portal</Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
             <button 
                onClick={toggleTheme}
                className="text-gray-500 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 transition-colors duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/20'
                    : 'text-gray-600 dark:text-gray-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt- pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-col gap-3">
               <Button variant="outline" fullWidth icon={<ShoppingCart className="w-4 h-7 mr-2"/>}>
                  View Cart (0)
               </Button>
               <Button variant="primary" fullWidth>Partner Login</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
