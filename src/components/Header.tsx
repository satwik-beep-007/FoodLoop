import { useState } from 'react';
import { Search, Heart, ShoppingCart, Menu, X, Utensils, Apple, Leaf } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const navLinks = [
  { label: 'Home', path: '/dashboard', icon: null },
  { label: 'Chicken Cuts', path: '/chicken', icon: Utensils, color: 'hover:text-emerald-700 hover:bg-emerald-50', active: 'text-emerald-700 bg-emerald-50' },
  { label: 'Fruits', path: '/fruits', icon: Apple, color: 'hover:text-green-600 hover:bg-green-50', active: 'text-green-600 bg-green-50' },
  { label: 'Vegetables', path: '/vegetables', icon: Leaf, color: 'hover:text-teal-600 hover:bg-teal-50', active: 'text-teal-600 bg-teal-50' },
  { label: 'Profile', path: '/profile', icon: null },
  { label: 'History', path: '/transactions', icon: null },
];

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, cartTotal } = useCart();
  const { wishlistCount } = useWishlist();
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigate('/dashboard')}
          >
            <div className="w-8 h-8 bg-emerald-700 rounded-full flex items-center justify-center group-hover:bg-emerald-800 transition-colors">
              <Utensils className="w-4 h-4 text-white" />
            </div>
            <span className="font-playfair text-xl font-bold text-emerald-800 italic">FoodLoop</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const Icon = link.icon;
              return (
                <button
                  key={link.label}
                  onClick={() => navigate(link.path)}
                  className={`flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-full transition-colors duration-200 ${
                    isActive
                      ? (link.active || 'text-emerald-700 bg-emerald-50')
                      : `text-gray-600 ${link.color || 'hover:text-emerald-700 hover:bg-gray-50'}`
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-gray-500 hover:text-emerald-700 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button
              className="relative text-gray-500 hover:text-rose-500 transition-colors"
              onClick={() => navigate('/wishlist')}
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              className="relative text-gray-500 hover:text-emerald-700 transition-colors"
              onClick={() => navigate('/order')}
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-700 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <span className="text-sm font-semibold text-gray-700">₹{cartTotal.toFixed(0)}</span>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-600 rounded-full p-2 -mr-2 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1 shadow-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.label}
                onClick={() => { navigate(link.path); setMobileOpen(false); }}
                className="w-full flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {Icon && <Icon className="w-4 h-4" />}
                {link.label}
              </button>
            );
          })}
          <div className="flex items-center justify-between gap-4 pt-3 border-t border-gray-100">
            <Search className="w-5 h-5 text-gray-500" />
            <button
              className="relative"
              onClick={() => { setMobileOpen(false); navigate('/wishlist'); }}
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-rose-500 text-rose-500' : 'text-gray-500'}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button className="relative" onClick={() => { setMobileOpen(false); navigate('/order'); }}>
              <ShoppingCart className="w-5 h-5 text-gray-500" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-emerald-700 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <span className="text-sm font-semibold text-gray-700">₹{cartTotal.toFixed(0)}</span>
          </div>
        </div>
      )}
    </header>
  );
}
