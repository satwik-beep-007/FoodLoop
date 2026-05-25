import { ArrowRight, Truck } from 'lucide-react';
import { meatImages } from '../data/meatImages';

export default function PromoBanners() {
  return (
    <section className="py-8 sm:py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* Banner 1 – Red: Chicken Breast */}
          <div className="relative rounded-2xl overflow-hidden min-h-[200px] p-5 sm:p-7 flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-red-700 to-red-500" />
            <div className="absolute inset-0 opacity-10">
              <img
                src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=400&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10">
              <p className="text-emerald-100 text-xs font-medium tracking-widest uppercase mb-1">Protein Rich</p>
              <h3 className="font-playfair text-2xl font-bold text-white leading-tight mb-2">Chicken Breast</h3>
              <div className="inline-block bg-amber-400 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                Save 20%
              </div>
              <div>
                <button className="flex items-center gap-2 text-white text-sm font-semibold hover:gap-3 transition-all">
                  Order Now <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="absolute right-4 bottom-0 w-28 h-36 z-10">
              <img
                src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=200&auto=format&fit=crop"
                alt="chicken breast"
                className="w-full h-full object-cover rounded-t-2xl opacity-90"
              />
            </div>
          </div>

          {/* Banner 2 – Dark: Curry Cut */}
          <div className="relative rounded-2xl overflow-hidden min-h-[200px] p-5 sm:p-7 flex flex-col justify-between">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700" />
            <div className="absolute inset-0 opacity-20">
              <img
                src={meatImages.chickenCurry}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10">
              <p className="text-amber-300 text-xs font-medium tracking-widest uppercase mb-1">Indian Style</p>
              <h3 className="font-playfair text-2xl font-bold text-white leading-tight mb-3">Curry Cut</h3>
              <div className="flex items-center gap-2 text-gray-300 text-xs mb-4">
                <Truck className="w-3 h-3 text-amber-400" />
                <span>Express Delivery Available</span>
              </div>
              <button className="flex items-center gap-2 bg-amber-500 text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-amber-400 transition-colors">
                Shop Now <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="absolute right-3 bottom-0 w-28 h-36 z-10">
              <img
                src={meatImages.chickenCurry}
                alt="curry cut"
                className="w-full h-full object-cover rounded-t-2xl opacity-80"
              />
            </div>
          </div>

          {/* Banner 3 – Orange: Chicken Wings */}
          <div className="relative rounded-2xl overflow-hidden min-h-[200px] p-5 sm:p-7 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-amber-500" />
            <div className="absolute inset-0 opacity-10">
              <img
                src="https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=400&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10">
              <p className="text-amber-100 text-xs font-medium tracking-widest uppercase mb-1">Bestseller</p>
              <h3 className="font-playfair text-2xl font-bold text-white leading-tight mb-1">Chicken Wings</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-3xl font-bold text-white">₹179</span>
                <span className="text-white/70 text-sm line-through">₹220</span>
                <span className="text-xs text-white/80">/ 500g</span>
              </div>
              <button className="flex items-center gap-2 bg-white text-amber-600 text-xs font-bold px-4 py-2 rounded-full hover:bg-amber-50 transition-colors">
                Order Now <ArrowRight className="w-3 h-3" />
              </button>
            </div>
            <div className="absolute right-3 bottom-0 w-28 h-36 z-10">
              <img
                src="https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=200&auto=format&fit=crop"
                alt="chicken wings"
                className="w-full h-full object-cover rounded-t-2xl opacity-90"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
