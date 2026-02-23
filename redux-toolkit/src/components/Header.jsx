import React from 'react'
import { ShoppingCart } from "lucide-react";
import AddToCart from './AddToCart';
const Header = () => {
  return (
    <header className="w-full bg-white shadow-md border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Brand */}
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
            MyStore
        </h1>

        {/* Right Section */}
        <div className="flex items-center gap-6">
            
            {/* Navigation (optional) */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-black transition">
                Home
            </a>
            <a href="#" className="hover:text-black transition">
                Shop
            </a>
            <a href="#" className="hover:text-black transition">
                Contact
            </a>
            </nav>
            <AddToCart />
        </div>
        </div>
    </header>
  )
}

export default Header
