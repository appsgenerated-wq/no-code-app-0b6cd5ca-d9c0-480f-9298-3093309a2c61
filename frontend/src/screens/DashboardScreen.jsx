import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/apiService';
import Button from '../components/Button';
import Card from '../components/Card';
import { PlusIcon } from '@heroicons/react/24/solid';

const DashboardScreen = () => {
    const { user } = useAuth();
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                // This example fetches all recipes. In a real app, you might fetch user-specific data.
                const data = await apiService.get('/entities/Recipe'); 
                setRecipes(data.items);
            } catch (error) {
                console.error('Failed to fetch recipes:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchRecipes();
    }, []);

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
                    <Button href="/recipes/new" variant="primary">
                        <PlusIcon className="h-5 w-5 mr-2" />
                        New Recipe
                    </Button>
                </div>
            </header>
            <main className="py-10">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <Card title="Dashboard Overview">
                        <p className="text-gray-600 mb-4">Here's a quick look at your FoodApp activity.</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           <div className="bg-blue-50 p-6 rounded-lg">
                                <h3 className="font-semibold text-gray-800">Total Recipes</h3>
                                <p className="text-3xl font-bold text-blue-600 mt-2">{loading ? '...' : recipes.length}</p>
                            </div>
                            <div className="bg-green-50 p-6 rounded-lg">
                                <h3 className="font-semibold text-gray-800">Your Recipes</h3>
                                <p className="text-3xl font-bold text-green-600 mt-2">{loading ? '...' : recipes.filter(r => r.authorId === user?.id).length}</p>
                            </div>
                        </div>
                         <div className="mt-6">
                            <Button href="/recipes">View All Recipes</Button>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    );
};

export default DashboardScreen;
