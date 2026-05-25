import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, Utensils, Apple, Leaf } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const chickenLinks = ['Chicken Breast', 'Curry Cut', 'Drumsticks', 'Wings', 'Thigh Cut'];
const fruitLinks = ['Alphonso Mangoes', 'Strawberries', 'Watermelon', 'Dragon Fruit', 'Pomegranate'];
const vegLinks = ['Baby Spinach', 'Broccoli', 'Cherry Tomatoes', 'Capsicum Mix', 'Zucchini'];
const customerLinks = ['My Account', 'Track My Order', 'Returns', 'Wishlist', 'Help Center'];

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-emerald-700 rounded-full flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="font-playfair text-2xl font-bold text-white italic">FoodLoop</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Your trusted source for farm-fresh chicken cuts, seasonal fruits, and crisp vegetables — hygienically packed and delivered daily.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>1800-88-FRESH (37374)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>support@foodloop.in</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>123 Fresh Market Lane, Hyderabad, Telangana - 500001</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-emerald-700 rounded-full flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Chicken Cuts */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <Utensils className="w-4 h-4 text-amber-400" /> Chicken
            </h4>
            <ul className="space-y-2.5">
              {chickenLinks.map((link) => (
                <li key={link}>
                  <button onClick={() => navigate('/chicken')} className="text-gray-400 hover:text-amber-400 text-sm transition-colors text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Fruits */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <Apple className="w-4 h-4 text-green-400" /> Fruits
            </h4>
            <ul className="space-y-2.5">
              {fruitLinks.map((link) => (
                <li key={link}>
                  <button onClick={() => navigate('/fruits')} className="text-gray-400 hover:text-green-400 text-sm transition-colors text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Vegetables */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
              <Leaf className="w-4 h-4 text-teal-400" /> Vegetables
            </h4>
            <ul className="space-y-2.5">
              {vegLinks.map((link) => (
                <li key={link}>
                  <button onClick={() => navigate('/vegetables')} className="text-gray-400 hover:text-teal-400 text-sm transition-colors text-left">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer + Newsletter */}
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Customers</h4>
              <ul className="space-y-2.5">
                {customerLinks.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">Newsletter</h4>
              <p className="text-gray-400 text-xs mb-3">Deals on chicken, fruits & vegetables.</p>
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full bg-gray-800 text-white text-sm px-4 py-2.5 rounded-full border border-gray-700 focus:outline-none focus:border-emerald-600 placeholder-gray-500"
                />
                <button className="w-full bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-full hover:bg-emerald-800 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>

            <div>
              <h5 className="text-white text-xs font-semibold uppercase tracking-wider mb-2">Delivery Hours</h5>
              <div className="space-y-1.5 text-xs text-gray-400">
                <div className="flex justify-between"><span>Mon – Sat</span><span>6:00 – 22:00</span></div>
                <div className="flex justify-between"><span>Sunday</span><span>7:00 – 20:00</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            © 2024 FoodLoop. Chicken · Fruits · Vegetables. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            {['UPI', 'Visa', 'MC', 'PhonePe'].map((method) => (
              <div key={method} className="bg-gray-800 text-gray-400 text-[10px] font-semibold px-2.5 py-1 rounded">
                {method}
              </div>
            ))}
          </div>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
