import React, { useState } from 'react';
import { Beer, Menu } from 'lucide-react';

const Navigation = ({ currentPage, navigate, scrolled }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const menuItems = [
        { path: '/', label: 'Home' },
        { path: '/birre', label: 'Le Birre' },
        { path: '/eventi', label: 'Eventi' },
        { path: '/partner', label: 'Partner' },
        { path: '/contatti', label: 'Contatti' }
    ];

    return (
        <nav className={`fixed w-full z-40 transition-all duration-300 ${scrolled ? 'bg-red-600 shadow-2xl py-3' : 'bg-red-600/95 py-5'}`}>
            <div className="container mx-auto px-6 flex justify-between items-center">
                <button onClick={() => navigate('/')} className="flex items-center space-x-4">
                    <div className="relative">
                        <div className="absolute inset-0 bg-yellow-400 blur-lg opacity-50"></div>
                        <Beer className="relative w-10 h-10 text-yellow-400 drop-shadow-lg" strokeWidth={2.5} />
                    </div>
                    <span className="text-3xl font-black text-white tracking-tight">PINTAREI BREWERY</span>
                </button>

                <div className="hidden md:flex space-x-8 text-white font-semibold">
                    {menuItems.map(item => (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`hover:text-yellow-300 transition ${currentPage === item.path ? 'text-yellow-300' : ''}`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="md:hidden text-white"
                >
                    <Menu className="w-8 h-8" />
                </button>
            </div>

            {mobileMenuOpen && (
                <div className="md:hidden bg-red-700 py-4">
                    {menuItems.map(item => (
                        <button
                            key={item.path}
                            onClick={() => {
                                navigate(item.path);
                                setMobileMenuOpen(false);
                            }}
                            className={`block w-full text-left px-6 py-3 text-white hover:bg-red-800 ${currentPage === item.path ? 'bg-red-800' : ''}`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navigation;