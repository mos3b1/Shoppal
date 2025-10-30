"use client";   
import React from 'react';
import { Youtube, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Logo */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            <span className="bg-orange-500 text-white px-2 py-1 rounded">S</span>
            <span>hopPal</span>
          </h2>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-500 mb-8"></div>

        {/* Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          
          {/* Shop */}
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  All Products
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  New Arrivals
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Best Sellers
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Gift Ideas
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Shipping & Returns
                </a>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-blue-100 hover:text-white transition text-sm">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Join Us / Social Media */}
          <div>
            <h3 className="font-bold text-lg mb-4">Join Us</h3>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="bg-blue-500 hover:bg-blue-400 p-2 rounded-full transition"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a 
                href="#" 
                className="bg-blue-500 hover:bg-blue-400 p-2 rounded-full transition"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                className="bg-blue-500 hover:bg-blue-400 p-2 rounded-full transition"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="#" 
                className="bg-blue-500 hover:bg-blue-400 p-2 rounded-full transition"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="bg-blue-500 hover:bg-blue-400 p-2 rounded-full transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-blue-500 mb-6"></div>

        {/* Copyright */}
        <div className="text-center text-blue-200 text-sm">
          <p>CompanyName @ 202X. All rights reserved</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;