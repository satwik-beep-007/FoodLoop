import { Truck, Clock, Shield, ThumbsUp } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Delivery',
    desc: 'On all orders above ₹500',
  },
  {
    icon: Clock,
    title: '30–40 Min Delivery',
    desc: 'Express delivery to your door',
  },
  {
    icon: Shield,
    title: 'Hygienically Packed',
    desc: 'Sealed & cold-chain delivered',
  },
  {
    icon: ThumbsUp,
    title: '100% Fresh',
    desc: 'No preservatives, farm sourced',
  },
];

export default function FreeShipping() {
  const handleShopNow = () => {
    const path = window.location.pathname;
    if (path === '/dashboard') {
      const el = document.querySelector('[data-section="shop-by-category"]');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const target =
      path.includes('/fruits')
        ? '[data-section="fruit-best-sellers"]' 
        : path.includes('/vegetables')
        ? '[data-section="veggie-best-sellers"]'
        : path.includes('/chicken')
        ? '[data-section="chicken-best-sellers"]'
        : null;
    if (target) {
      const element = document.querySelector(target);
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-10 sm:py-14 bg-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features row */}
        <div className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-5 flex flex-col items-center text-center border border-emerald-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
                <f.icon className="w-6 h-6 text-emerald-700" />
              </div>
              <div className="font-semibold text-gray-800 text-sm">{f.title}</div>
              <div className="text-gray-400 text-xs mt-1">{f.desc}</div>
            </div>
          ))}
        </div>

        {/* Shop Now CTA row */}
        <div className="flex items-center justify-center pt-2">
          <button
            onClick={handleShopNow}
            className="bg-emerald-700 text-white font-semibold px-10 py-3 rounded-full hover:bg-emerald-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 text-sm"
          >
            Shop Now
          </button>
        </div>
      </div>
    </section>
  );
}
