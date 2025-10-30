// components/ShopByCategory.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface Category {
  slug: string;
  name: string;
  url: string;
}

const ShopByCategory = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/products/categories');
      const data = await response.json();
      
      // Format categories - API returns array of objects with slug, name, url
      setCategories(data.slice(0, 15)); // Get first 15 categories
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  // Function to get a placeholder image for each category
  const getCategoryImage = (categoryName: string) => {
    // You can replace these with actual category images
    const imageMap: { [key: string]: string } = {
      'beauty': 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop',
      'fragrances': 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&h=200&fit=crop',
      'furniture': 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&h=200&fit=crop',
      'groceries': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop',
      'smartphones': 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&h=200&fit=crop',
      'laptops': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop',
      'mens-shirts': 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=200&fit=crop',
      'mens-shoes': 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=200&fit=crop',
      'womens-dresses': 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=200&h=200&fit=crop',
      'womens-shoes': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=200&h=200&fit=crop',
    };

    return imageMap[categoryName] || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop';
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-48">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gray-50">
      {/* Header */}
      <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
        Shop by Category
      </h2>

      {/* Categories Carousel */}
      <div className="relative px-12">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={2}
          navigation={{
            prevEl: '.swiper-button-prev-custom',
            nextEl: '.swiper-button-next-custom',
          }}
          pagination={{
            clickable: true,
            el: '.swiper-pagination-custom',
          }}
          breakpoints={{
            640: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 5,
            },
            1024: {
              slidesPerView: 7,
            },
            1280: {
              slidesPerView: 8,
            },
          }}
          className="category-swiper"
        >
          {categories.map((category, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center cursor-pointer group">
                {/* Category Image Circle */}
                <div className="relative w-24 h-24 mb-3 rounded-full overflow-hidden bg-orange-100 border-4 border-orange-200 group-hover:border-orange-400 transition-all duration-300 group-hover:scale-110">
                  <img
                    src={getCategoryImage(category.slug)}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Category Name */}
                <p className="text-sm font-semibold text-gray-700 text-center group-hover:text-orange-500 transition-colors capitalize">
                  {category.name}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-orange-500 hover:text-white transition-all">
          <ChevronLeft size={24} />
        </button>
        <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-orange-500 hover:text-white transition-all">
          <ChevronRight size={24} />
        </button>

        {/* Custom Pagination */}
        <div className="swiper-pagination-custom mt-6 flex justify-center"></div>
      </div>

      {/* Custom Swiper Pagination Styles */}
      <style jsx global>{`
        .swiper-pagination-custom .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: #d1d5db;
          opacity: 1;
        }
        .swiper-pagination-custom .swiper-pagination-bullet-active {
          background: #f97316;
          width: 24px;
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
};

export default ShopByCategory;