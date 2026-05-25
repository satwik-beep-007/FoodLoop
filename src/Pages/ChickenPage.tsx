import Header from '../components/Header';
import BestSellers from '../components/BestSellers';
import FreshClean from '../components/FreshClean';
import FreeShipping from '../components/FreeShipping';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import { Utensils } from 'lucide-react';

export default function ChickenPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Page Hero */}
      <section className="relative bg-rose-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-950 via-rose-800 to-rose-600 z-10" />
        <img
          src="https://images.unsplash.com/photo-1604503468506-a8da13d82791?q=80&w=1400&auto=format&fit=crop"
          alt="chicken"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex items-center gap-5">
          <div className="w-14 h-14 bg-rose-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Utensils className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="text-rose-200 text-xs font-semibold tracking-widest uppercase mb-1">Farm Fresh · Delivered Daily</p>
            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-white">Chicken Cuts</h1>
          </div>
        </div>
      </section>

      <main>
        <BestSellers />
        <FreshClean />
        <FreeShipping />
        <Testimonials category="chicken" />
      </main>
      <Footer />
    </div>
  );
}
