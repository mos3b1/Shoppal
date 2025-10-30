"use client";
import React, { useState, useEffect } from 'react';

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

interface ApiResponse {
  products: Product[];
}

const FourCategoryProducts = () => {
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [topRated, setTopRated] = useState<Product[]>([]);
  const [specialItems, setSpecialItems] = useState<Product[]>([]);
  const [newArrivals, setNewArrivals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const fetchAllProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/products?limit=12');
      const data: ApiResponse = await response.json();
      
      // Split products into 4 categories (3 products each)
      setBestSellers(data.products.slice(0, 3));
      setTopRated(data.products.slice(3, 6));
      setSpecialItems(data.products.slice(6, 9));
      setNewArrivals(data.products.slice(9, 12));
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const ProductCard = ({ product }: { product: Product }) => (
    <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition cursor-pointer">
      <div className="w-16 h-16 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-600 mb-1 truncate">
          Put the name of your product Here
        </p>
        <p className="text-lg font-semibold text-blue-600">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );

  const CategorySection = ({ title, products }: { title: string; products: Product[] }) => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <h3 className="text-base font-bold text-gray-900 uppercase">{title}</h3>
      </div>
      <div className="p-2">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <CategorySection title="BEST SELLERS" products={bestSellers} />
        <CategorySection title="TOP RATED" products={topRated} />
        <CategorySection title="SPEICAL ITEMS" products={specialItems} />
        <CategorySection title="NEW ARRIVALS" products={newArrivals} />
      </div>
    </div>
  );
};

export default FourCategoryProducts;