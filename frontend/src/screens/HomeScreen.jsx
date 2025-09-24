import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeatureCard from '../components/FeatureCard';
import Footer from '../components/Footer';
import { BookOpenIcon, SparklesIcon, UsersIcon } from '@heroicons/react/24/outline';

const HomeScreen = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: <BookOpenIcon className="h-8 w-8 text-blue-600" />,
      title: 'Create Your Cookbook',
      description: 'Easily add, save, and organize your favorite recipes in your personal digital cookbook.'
    },
    {
      icon: <SparklesIcon className="h-8 w-8 text-blue-600" />,
      title: 'Discover New Flavors',
      description: 'Explore a vast collection of recipes from around the world shared by our vibrant community.'
    },
    {
      icon: <UsersIcon className="h-8 w-8 text-blue-600" />,
      title: 'Share with Community',
      description: 'Share your culinary creations with fellow food lovers and get inspired by others.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero 
          title="Discover & Share Amazing Recipes"
          subtitle="Your personal kitchen companion. Find inspiration, save your favorite recipes, and share your culinary creations with a community of food lovers."
          primaryAction={user ? { text: 'Go to Recipes', href: '/recipes' } : { text: 'Get Started for Free', href: '/register' }}
          secondaryAction={{ text: 'Browse Recipes', href: '/recipes' }}
        />
        
        <section id="features" className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-base font-semibold text-blue-600 tracking-wide uppercase">Features</h2>
              <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">Everything You Need in a Recipe App</p>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">From finding your next meal to organizing your family favorites.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-blue-700">
          <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              <span className="block">Ready to start cooking?</span>
            </h2>
            <p className="mt-4 text-lg leading-6 text-blue-100">Join thousands of home cooks today. It's free to get started.</p>
            <Link
              to={user ? "/recipes" : "/register"}
              className="mt-8 w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-blue-600 bg-white hover:bg-blue-50 sm:w-auto"
            >
              {user ? "Explore Recipes" : "Sign Up Now"}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomeScreen;
