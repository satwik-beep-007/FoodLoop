import { useState } from 'react';
import { ShoppingCart, ChevronRight, CheckCircle } from 'lucide-react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { meatImages } from '../data/meatImages';

const weightOptions = ['250g', '500g', '750g', '1kg', '2kg'];
const weightMultipliers: Record<string, number> = {
  '250g': 0.5,
  '500g': 1,
  '750g': 1.5,
  '1kg': 2,
  '2kg': 3.5,
};

const products = [
  {
    id: 1,
    name: 'Chicken Breast Cut',
    subtitle: 'Boneless premium breast pieces perfect for grilling',
    basePrice: 249,
    oldBasePrice: 299,
    rating: 5,
    reviews: 124,
    image: meatImages.chickenBreast,
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Chicken Drumsticks',
    subtitle: 'Fresh tender drumsticks perfect for frying and BBQ',
    basePrice: 189,
    oldBasePrice: 239,
    rating: 5,
    reviews: 98,
    image: meatImages.chickenDrumsticks,
    badge: 'Popular',
  },
  {
    id: 3,
    name: 'Chicken Wings',
    subtitle: 'Fresh tender wings for spicy starters and BBQ',
    basePrice: 179,
    oldBasePrice: 220,
    rating: 5,
    reviews: 67,
    image: meatImages.chickenWings,
    badge: 'Party Pack',
  },
  {
    id: 4,
    name: 'Chicken Thighs',
    subtitle: 'Tender juicy dark meat perfect for curries and roasting',
    basePrice: 229,
    oldBasePrice: 279,
    rating: 5,
    reviews: 54,
    image: meatImages.chickenLegs,
    badge: 'Protein Rich',
  },
  {
    id: 5,
    name: 'Chicken Curry Cut',
    subtitle: 'Bone-in chicken pieces ideal for home-style curries',
    basePrice: 199,
    oldBasePrice: 249,
    rating: 5,
    reviews: 61,
    image: meatImages.chickenCurry,
    badge: 'Curry Cut',
  },
];

function FreshCard({ product }: { product: (typeof products)[0] }) {
  const { addItem } = useCart();
  const [selectedWeight, setSelectedWeight] = useState('500g');
  const [added, setAdded] = useState(false);
  const price = Math.round(product.basePrice * weightMultipliers[selectedWeight]);
  const oldPrice = Math.round(product.oldBasePrice * weightMultipliers[selectedWeight]);

  function handleAdd() {
    addItem({
      name: product.name,
      description: `${selectedWeight} | ${product.subtitle.split(' ').slice(0, 4).join(' ')}`,
      price,
      image: product.image,
      badge: 'FRESH',
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative bg-gray-50 h-48 overflow-hidden">
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-700 text-white shadow">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <StarRating rating={product.rating} count={product.reviews} />
        <h3 className="font-semibold text-gray-800 text-sm mt-2 mb-0.5">{product.name}</h3>
        <p className="text-xs text-gray-400 mb-3 line-clamp-1">{product.subtitle}</p>

        <div className="flex flex-wrap gap-1 mb-3">
          {weightOptions.map((w) => (
            <button
              key={w}
              onClick={() => setSelectedWeight(w)}
              className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold transition-all ${
                selectedWeight === w
                  ? 'border-rose-600 bg-rose-600 text-white'
                  : 'border-gray-200 text-gray-500 hover:border-rose-400 hover:text-rose-500'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-rose-700 font-bold">₹{price}</span>
            <span className="text-gray-400 text-xs line-through ml-1">₹{oldPrice}</span>
          </div>
        </div>
        <button
          onClick={handleAdd}
          className={`w-full flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-200 ${
            added ? 'bg-green-500 text-white' : 'bg-rose-600 text-white hover:bg-rose-700'
          }`}
        >
          {added ? <CheckCircle className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
          {added ? 'Added!' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export default function FreshClean() {
  return (
    <section className="py-12 sm:py-16 bg-gray-50" data-section="all-chicken-cuts">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-rose-600 text-xs font-semibold tracking-widest uppercase mb-1">Complete Selection</p>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              All Chicken Cuts
            </h2>
            <p className="text-gray-500 text-sm max-w-md">
              Every cut is processed hygienically and delivered fresh — chicken, no compromise.
            </p>
          </div>
          <button className="hidden md:flex items-center gap-1 text-rose-600 text-sm font-semibold hover:text-rose-700 transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {products.map((product) => (
            <FreshCard key={product.id} product={product} />
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">
          Fresh stock added daily. Limited quantities available.{' '}
          <a href="#" className="text-rose-600 font-medium hover:underline">See All Products</a>
        </p>
      </div>
    </section>
  );
}
