import React, { useEffect } from 'react'
import { ShoppingCart } from "lucide-react";
import { useDispatch, useSelector } from 'react-redux';
import { addItem, clearAllItems, removeItem } from '../redux/slice';
import { fetchProducts } from '../redux/productsSlice';
const Products = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts())
  }, [])
  const productsSelector = useSelector((state)=> state.products.items)
  console.log("productsSelector", productsSelector)
  return (
    <div>
        <button className='bg-amber-500 cursor-pointer mb-8' onClick={() => dispatch(clearAllItems())}>Clear all Cart</button>
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-4'>
            {productsSelector?.length > 0 ? (
                productsSelector.map((item) => (
                                    <div key={item.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden group border">
                        {/* Product Image */}
                        <div className="overflow-hidden">
                        <img
                            src={item.thumbnail}
                            alt={item.title}
                            className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                        />
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col gap-3">
                        {/* Title */}
                        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
                            {item.title}
                        </h2>

                        {/* Description */}
                        <p className="text-sm text-gray-500 line-clamp-2">
                            {item.description}
                        </p>

                        {/* Price + Button */}
                        <div className="flex items-center justify-between mt-3">
                            <span className="text-xl font-bold text-gray-900">
                            $ {item.price}
                            </span>
                            <div className='flex items-center gap-2'>
                                <button
                                onClick={() => dispatch(addItem())}
                                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                                >
                                <ShoppingCart className="w-4 h-4" />
                                Add
                                </button>
                                <button
                                onClick={() => dispatch(removeItem())}
                                className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                                >
                                <ShoppingCart className="w-4 h-4" />
                                Remove
                                </button>

                            </div>
                        </div>
                        </div>
                    </div>
                ))
                ) : (
                <p className="text-gray-500">No products found.</p>
            )}

        </div>
    </div>

  )
}

export default Products
