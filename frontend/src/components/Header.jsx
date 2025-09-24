import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from './Button';
import { BookOpenIcon } from '@heroicons/react/24/solid';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <BookOpenIcon className="h-8 w-8 text-blue-600" />
            <Link to="/" className="text-2xl font-bold text-gray-900">
              FoodApp
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8 text-lg">
            <a href="#features" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Features</a>
            <Link to="/recipes" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">Recipes</Link>
          </nav>
          
          <div className="flex items-center space-x-2">
            {user ? (
              <>
                <span className='hidden sm:inline text-gray-700 font-medium'>Welcome, {user.name}!</span>
                <Button href="/dashboard" variant="secondary" size="sm">Dashboard</Button>
                <Button onClick={logout} variant="outline" size="sm">Logout</Button>
              </> 
            ) : (
              <>
                <Button href="/login" variant="secondary" size="sm">Sign In</Button>
                <Button href="/register" size="sm">Get Started</Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
