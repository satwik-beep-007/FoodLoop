import { Truck, Clock, Shield, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { meatImages } from '../data/meatImages';

export default function Hero() {
  const navigate = useNavigate();

  const scrollToCategories = () => {
    const el = document.querySelector('[data-section="shop-by-category"]');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* ── Main Hero Banner ── */}
      <section className="relative bg-stone-900 overflow-hidden">
        {/* 3-panel image collage: chicken | fruits | vegetables */}
        <div className="absolute inset-0 z-0 flex">
          <div className="flex-1 relative">
            <img
              src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop"
              alt="chicken"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 relative">
            <img
              src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=800&auto=format&fit=crop"
              alt="fruits"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 relative">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop"
              alt="vegetables"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Strong left-side overlay so text is readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-900/80 to-stone-800/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-5 flex-wrap">
              <span className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">Farm Fresh</span>
              <span className="bg-white/15 border border-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full">Delivered Daily</span>
            </div>
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-50 leading-tight mb-5 drop-shadow-lg">
              Fresh Food,<br />
              <span className="text-amber-400 italic">Delivered Daily</span>
            </h1>
            <p className="text-stone-300 text-base md:text-lg max-w-xl mb-8 leading-relaxed">
              From farm-fresh chicken cuts to seasonal fruits and crisp vegetables — everything you need, delivered straight to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <button
                onClick={scrollToCategories}
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm"
              >
                Shop Now <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-5 flex-wrap">
              <div className="flex items-center gap-2 text-stone-300 text-sm">
                <Truck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Free Delivery above ₹500</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300 text-sm">
                <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Hygienically Packed</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300 text-sm">
                <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>30-40 min Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3 Category Cards ── */}
      <section data-section="shop-by-category" className="bg-stone-50 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-emerald-600 text-xs font-semibold tracking-widest uppercase mb-1">What We Deliver</p>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900">Shop by Category</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {/* Chicken Cuts */}
            <div
              onClick={() => navigate('/chicken')}
              className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=800&auto=format&fit=crop"
                  alt="Chicken Cuts"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.currentTarget.src = meatImages.chickenBreast; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-900/70 via-rose-700/10 to-transparent" />
                <span className="absolute top-4 left-4 bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full">🍗 Farm Fresh</span>
              </div>
              <div className="p-5">
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-1">Chicken Cuts</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  Hygienically processed chicken — breast, curry cut, drumsticks, wings and more. Freshly cut and delivered daily.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Starting from <span className="text-rose-600 font-bold">₹179</span></span>
                  <span className="flex items-center gap-1 text-rose-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    View All <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Fruits */}
            <div
              onClick={() => navigate('/fruits')}
              className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=800&auto=format&fit=crop"
                  alt="Fresh Fruits"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-700/20 to-transparent" />
                <span className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">🍎 Seasonal</span>
              </div>
              <div className="p-5">
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-1">Fresh Fruits</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  Handpicked seasonal fruits sourced directly from farms — mangoes, strawberries, watermelon and more.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Starting from <span className="text-emerald-600 font-bold">₹25</span></span>
                  <span className="flex items-center gap-1 text-emerald-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    View All <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Vegetables */}
            <div
              onClick={() => navigate('/vegetables')}
              className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=800&auto=format&fit=crop"
                  alt="Fresh Vegetables"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-teal-700/20 to-transparent" />
                <span className="absolute top-4 left-4 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full">🥦 Organic</span>
              </div>
              <div className="p-5">
                <h3 className="font-playfair text-xl font-bold text-gray-900 mb-1">Fresh Vegetables</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  Farm-to-table in under 24 hours. No cold storage, no preservatives — spinach, broccoli, tomatoes and more.
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Starting from <span className="text-teal-600 font-bold">₹35</span></span>
                  <span className="flex items-center gap-1 text-teal-600 text-sm font-semibold group-hover:gap-2 transition-all">
                    View All <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
