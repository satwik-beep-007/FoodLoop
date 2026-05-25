import { Utensils } from 'lucide-react';

const galleryImages = [
  'https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1563114773-84221bd62daa?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=600&auto=format&fit=crop',
];

export default function GallerySection() {
  return (
    <section className="py-4 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[130px] sm:auto-rows-[160px] lg:auto-rows-[180px]">
          <div className="row-span-2 rounded-2xl overflow-hidden">
            <img src={galleryImages[0]} alt="Fresh chicken" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden bg-emerald-50 border border-emerald-100 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 bg-emerald-700 rounded-full flex items-center justify-center mb-3">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <p className="text-emerald-700 text-xs font-semibold tracking-widest uppercase">Now Open</p>
            <h3 className="font-playfair text-xl font-bold text-gray-800 mt-1 leading-tight">FRESH<br />DAILY</h3>
            <p className="text-gray-400 text-xs mt-2">Chicken · Fruits · Veggies</p>
          </div>
          <div className="rounded-2xl overflow-hidden hidden md:block">
            <img src={galleryImages[1]} alt="Fresh fruits" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden hidden lg:block">
            <img src={galleryImages[2]} alt="Fresh vegetables" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img src={galleryImages[3]} alt="Chicken wings" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="row-span-2 rounded-2xl overflow-hidden hidden md:block">
            <img src={galleryImages[4]} alt="Watermelon" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="rounded-2xl overflow-hidden hidden lg:block">
            <img src={galleryImages[5]} alt="Spinach" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
