import { Drumstick, Apple, Leaf } from 'lucide-react';

const badges = [
  { icon: Drumstick, label: 'Farm Fresh Chicken', color: 'text-emerald-600 bg-emerald-50' },
  { icon: Apple, label: 'Seasonal Fruits', color: 'text-green-500 bg-green-50' },
  { icon: Leaf, label: 'Organic Vegetables', color: 'text-teal-500 bg-teal-50' },
  { icon: Drumstick, label: 'No Preservatives', color: 'text-amber-500 bg-amber-50' },
  { icon: Leaf, label: 'FoodLoop Fresh', color: 'text-gray-500 bg-gray-50' },
];

export default function GiftCard() {
  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden min-h-[220px] bg-white border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1400&auto=format&fit=crop"
            alt="FoodLoop background"
            className="absolute inset-0 w-full h-full object-cover opacity-5"
          />
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-emerald-100/30 rounded-full" />
          <div className="absolute -bottom-8 right-32 w-32 h-32 bg-green-100/30 rounded-full" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-5 sm:p-8 lg:p-10 gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
              <div className="flex gap-2">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl shadow flex items-center justify-center">
                  <div className="w-9 h-9 bg-emerald-700 rounded-full flex items-center justify-center">
                    <Drumstick className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="w-14 h-14 bg-green-50 rounded-2xl shadow flex items-center justify-center">
                  <div className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center">
                    <Apple className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="w-14 h-14 bg-teal-50 rounded-2xl shadow flex items-center justify-center">
                  <div className="w-9 h-9 bg-teal-600 rounded-full flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
              <div>
                <span className="text-amber-500 text-xs font-semibold tracking-widest uppercase">Special Offer</span>
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-gray-900 mb-1">FoodLoop Store</h3>
                <p className="text-gray-500 text-sm font-semibold">Gift Card</p>
                <p className="text-gray-400 text-xs mt-2 max-w-xs">
                  Treat your loved ones with fresh chicken, seasonal fruits, or organic vegetables. Perfect for every occasion.
                </p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="mb-3">
                <span className="text-gray-400 text-xs">Starting from</span>
                <div className="text-3xl font-bold text-emerald-700">₹299</div>
              </div>
              <button className="bg-emerald-700 text-white font-semibold px-8 py-3 rounded-full hover:bg-emerald-800 transition-all duration-300 shadow-md text-sm">
                Buy Now
              </button>
            </div>
          </div>
        </div>

        {/* Brand badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:gap-8">
          {badges.map((badge) => (
            <div key={badge.label} className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${badge.color} cursor-pointer`}>
              <badge.icon className="w-3.5 h-3.5" />
              <span className="text-xs font-semibold">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
