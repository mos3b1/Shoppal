// components/BestDeals.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { ShoppingCart, Eye, Heart, ArrowRight } from 'lucide-react';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface ApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

const BestDeals = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch first 8 products
      const response = await fetch('https://dummyjson.com/products?limit=8');
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data: ApiResponse = await response.json();
      setProducts(data.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (id: number) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(fav => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    return [...Array(5)].map((_, i) => (
      <span key={i} className={`${i < fullStars ? 'text-yellow-400' : 'text-gray-300'}`}>
        ★
      </span>
    ));
  };

  const calculateOriginalPrice = (price: number, discount: number) => {
    return (price / (1 - discount / 100)).toFixed(2);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          <p className="font-semibold">Error loading products</p>
          <p className="text-sm">{error}</p>
          <button 
            onClick={fetchProducts}
            className="mt-2 text-sm underline hover:no-underline"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // Split products into featured (first one) and regular products
  const featuredProduct = products[0];
  const regularProducts = products.slice(1, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Best Deals</h2>
        <button className="flex items-center gap-2 text-orange-500 hover:text-orange-600 font-semibold transition">
          View All Products
          <ArrowRight size={20} />
        </button>
      </div>

      {/* Products Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* FEATURED PRODUCT - Left Side (Big) */}
        {featuredProduct && (
          <div className="lg:col-span-1 lg:row-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group h-auto">
              {/* Image Container */}
              <div className="relative overflow-hidden bg-gray-100">
                <img 
                  src={featuredProduct.thumbnail}
                  alt={featuredProduct.title}
                  className="w-full h-80 lg:h-96 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Discount Badge */}
                {featuredProduct.discountPercentage > 0 && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1.5 rounded-full text-sm font-bold">
                    -{Math.round(featuredProduct.discountPercentage)}%
                  </div>
                )}

                {/* Quick Action Buttons */}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white p-2.5 rounded-full shadow-lg hover:bg-orange-500 hover:text-white transition">
                    <Eye size={20} />
                  </button>
                  <button 
                    onClick={() => toggleFavorite(featuredProduct.id)}
                    className={`bg-white p-2.5 rounded-full shadow-lg transition ${
                      favorites.includes(featuredProduct.id) 
                        ? 'bg-red-500 text-white' 
                        : 'hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart size={20} fill={favorites.includes(featuredProduct.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="text-base font-bold text-gray-800 mb-3 line-clamp-2">
                  {featuredProduct.title}
                </h3>
                
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {featuredProduct.description}
                </p>

                <p className="text-xs text-gray-500 mb-3 capitalize">
                  {featuredProduct.brand} • {featuredProduct.category}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-base">
                    {renderStars(featuredProduct.rating)}
                  </div>
                  <span className="text-sm text-gray-400">({featuredProduct.rating.toFixed(1)})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-2xl font-bold text-orange-500">
                    ${featuredProduct.price.toFixed(2)}
                  </span>
                  {featuredProduct.discountPercentage > 0 && (
                    <span className="text-base text-gray-400 line-through">
                      ${calculateOriginalPrice(featuredProduct.price, featuredProduct.discountPercentage)}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition">
                  <ShoppingCart size={20} />
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        )}

        {/* REGULAR PRODUCTS - Right Side (Grid) */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {regularProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-gray-100">
                <img 
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Discount Badge */}
                {product.discountPercentage > 0 && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    -{Math.round(product.discountPercentage)}%
                  </div>
                )}

                {/* Quick Action Buttons - Bottom Left Corner */}
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <button className="bg-white p-2 rounded-md shadow-md hover:bg-orange-500 hover:text-white transition">
                    <Eye size={16} />
                  </button>
                  <button 
                    onClick={() => toggleFavorite(product.id)}
                    className={`bg-white p-2 rounded-md shadow-md transition ${
                      favorites.includes(product.id) 
                        ? 'bg-red-500 text-white' 
                        : 'hover:bg-red-500 hover:text-white'
                    }`}
                  >
                    <Heart size={16} fill={favorites.includes(product.id) ? "currentColor" : "none"} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2 h-10">
                  {product.title}
                </h3>
                
                <p className="text-xs text-gray-500 mb-3 truncate capitalize">
                  {product.brand} • {product.category}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex text-sm">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-xs text-gray-400">({product.rating.toFixed(1)})</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl font-bold text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.discountPercentage > 0 && (
                    <span className="text-sm text-gray-400 line-through">
                      ${calculateOriginalPrice(product.price, product.discountPercentage)}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition">
                  <ShoppingCart size={18} />
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default BestDeals;