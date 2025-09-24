import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpenIcon } from '@heroicons/react/24/solid';

const Footer = () => {
  const footerLinks = {
    'Product': [
      { name: 'Features', href: '#features' },
      { name: 'Recipes', href: '/recipes' },
      { name: 'Sign Up', href: '/register' },
    ],
    'Company': [
      { name: 'About Us', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    'Legal': [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8 xl:col-span-1">
            <div className='flex items-center space-x-2'>
              <BookOpenIcon className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold">FoodApp</span>
            </div>
            <p className="text-gray-400 text-base">
              Your personal kitchen companion. Find, create, and share amazing recipes.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-8 xl:mt-0 xl:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Product</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Product.map(link => (
                    <li key={link.name}>
                      <Link to={link.href} className="text-base text-gray-400 hover:text-white transition-colors">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Company</h3>
                 <ul className="mt-4 space-y-4">
                  {footerLinks.Company.map(link => (
                    <li key={link.name}>
                      <Link to={link.href} className="text-base text-gray-400 hover:text-white transition-colors">{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
             <div className="md:grid md:grid-cols-1 md:gap-8">
                <div>
                    <h3 className="text-sm font-semibold text-gray-200 tracking-wider uppercase">Legal</h3>
                    <ul className="mt-4 space-y-4">
                    {footerLinks.Legal.map(link => (
                        <li key={link.name}>
                        <Link to={link.href} className="text-base text-gray-400 hover:text-white transition-colors">{link.name}</Link>
                        </li>
                    ))}
                    </ul>
                </div>
             </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8">
          <p className="text-base text-gray-400 text-center">&copy; 2024 FoodApp. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
