import React from 'react'
import { ShoppingCart } from "lucide-react";
import { useSelector } from 'react-redux';
const AddToCart = () => {
  const selector = useSelector((state) => state.cart.value);
  return (
    <div>
        {/* Cart Button */}
          <button

            className="relative p-2 rounded-full hover:bg-gray-100 transition"
            >
            <ShoppingCart className="w-6 h-6 text-gray-700" />



                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold px-1.5 py-0.5 rounded-full">
                  {selector}
                </span>

          </button>
    </div>
  )
}

export default AddToCart
