import Header from '../components/Header';
import FruitsSection from '../components/FruitsSection';
import FreeShipping from '../components/FreeShipping';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import { Apple } from 'lucide-react';

export default function FruitsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Page Hero */}
      <section className="relative bg-emerald-800 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950 via-emerald-800 to-emerald-600 z-10" />
        <img
          src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1400&auto=format&fit=crop"
          alt="fruits"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex items-center gap-5">
          <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center flex-shrink-0">
            <Apple className="w-7 h-7 text-white" />
          </div>
          <div>
            <p className="text-amber-300 text-xs font-semibold tracking-widest uppercase mb-1">Seasonal · Handpicked Daily</p>
            <h1 className="font-playfair text-3xl sm:text-4xl font-bold text-white">Fresh Fruits</h1>
          </div>
        </div>
      </section>

      <main>
        <FruitsSection />
        <FreeShipping />
        <Testimonials category="fruits" />
      </main>
      <Footer />
    </div>
  );
}
