// components/TwoBanners.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import image1 from "../../public/two_images/Product_1.png"
import image2 from "../../public/two_images/Product_2.png"

const TwoImages  = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Banner 1 */}
        <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
          <div className="relative w-full h-64 md:h-72">
            <Image
              src={image1}
              alt="Banner 1"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* Banner 2 */}
        <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
          <div className="relative w-full h-64 md:h-72">
            <Image
              src={image2}
              alt="Banner 2"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default TwoImages ;

// Just replace "/banner1.jpg" and "/banner2.jpg" with your image paths!