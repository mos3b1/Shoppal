"use client"

import type React from "react"
import Image from 'next/image'

import { useState } from "react"
import { ShoppingCart, Heart, User, Search, Facebook, Twitter, Instagram, Linkedin, BookHeadphones, List } from "lucide-react"
import logo from "../../public/logo/logo_shoppal.png"
interface ShopPalHeaderProps {
  logoImage?: string
  onSearch?: (query: string) => void
  cartCount?: number
  wishlistCount?: number
}

export default function ShopPalHeader({ logoImage, onSearch, cartCount = 0, wishlistCount = 0 }: ShopPalHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Items")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchQuery)
    }
  }

  return (
    <div className="w-screen">
      {/* Top Banner */}
      <div style={{ background: 'linear-gradient(to right, var(--prim-color), var(--prim-hover))' }} className="text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <span>Welcome to ShopPal online eCommerce store.</span>
          <div className="flex items-center gap-4">
            <span>Join Us</span>
            <div className="flex gap-3">
              <Facebook size={16} className="cursor-pointer hover:opacity-80" />
              <Twitter size={16} className="cursor-pointer hover:opacity-80" />
              <Instagram size={16} className="cursor-pointer hover:opacity-80" />
              <Linkedin size={16} className="cursor-pointer hover:opacity-80" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div style={{ backgroundColor: 'var(--prim-color)' }} className="text-white py-4 px-4 ">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          {/* Logo */}
        
            <h2 className="text-3xl font-bold">
              <span className="bg-orange-500 text-white px-2 py-1 rounded">S</span>
              <span>hopPal</span>
            </h2>
       
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
            <div style={{ backgroundColor: 'var(--white-color)' }} className="flex  items-center rounded-lg overflow-hidden flex-1">

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{
                  color: 'var(--gray-700)',
                  borderRight: '1px solid var(--gray-300)'
                }}
                className="px-5 py-2 focus:outline-none cursor-pointer"
              >

                <option>All Items</option>
                <option>Electronics</option>
                <option>Clothing</option>
                <option>Books</option>
                <option>Home & Garden</option>
              </select>
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ color: 'var(--gray-700)' }}
                className="flex-1 px-4 py-2 focus:outline-none"
              />
              <button type="submit" style={{ color: 'var(--gray-700)' }} className="px-4 py-2 hover:opacity-80">
                <Search size={20} />
              </button>
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center gap-6">
            {/* Cart */}
            <div className="relative cursor-pointer hover:opacity-80 transition">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span style={{ backgroundColor: 'var(--danger-color)' }} className="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>

            {/* Wishlist */}
            <div className="relative cursor-pointer hover:opacity-80 transition">
              <Heart size={24} />
              {wishlistCount > 0 && (
                <span style={{ backgroundColor: 'var(--danger-color)' }} className="absolute -top-2 -right-2 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </div>

            {/* Account */}
            <User size={24} className="cursor-pointer hover:opacity-80 transition" />
          </div>
        </div>
      </div>

      {/* Secondary Navigation */}
      <div style={{
        backgroundColor: 'var(--gray-100)',
        borderBottom: '1px solid var(--gray-300)'
      }} className="px-4 py-3">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-2 hover:curser-pointer">
            <span style={{ color: 'var(--gray-700)' }} className="font-medium">All Categories</span>
            <span style={{ color: 'var(--gray-500)' }}>▼</span>
          </div>
          <button style={{ color: 'var(--prim-color)' }} className="hover:opacity-80 font-medium flex items-center gap-2">
            <BookHeadphones />
            Support
          </button>
        </div>
      </div>
    </div>
  )
}