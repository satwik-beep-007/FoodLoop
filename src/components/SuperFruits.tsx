import { useState } from 'react';
import { ShoppingCart, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { meatImages } from '../data/meatImages';

interface Product {
  id: number;
  name: string;
  subtitle: string;
  basePrice: number;
  oldBasePrice: number;
  rating: number;
  reviews: number;
  image: string;
  badge: string;
}

const weightOptions = ['250g', '500g', '750g', '1kg', '2kg'];
const weightMultipliers: Record<string, number> = {
  '250g': 0.5,
  '500g': 1,
  '750g': 1.5,
  '1kg': 2,
  '2kg': 3.5,
};

const products: Product[] = [
  {
    id: 1,
    name: 'Chicken Breast Cut',
    subtitle: 'Boneless premium breast pieces perfect for grilling and high-protein meals',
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
    subtitle: 'Juicy fresh drumsticks ideal for fry, curry, and BBQ',
    basePrice: 199,
    oldBasePrice: 249,
    rating: 4,
    reviews: 88,
    image: meatImages.chickenDrumsticks,
    badge: 'FoodLoop',
  },
  {
    id: 3,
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

function ProductCard({ product }: { product: Product }) {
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
      <div className="relative bg-gray-50 h-52 overflow-hidden">
        <span className="absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-700 text-white shadow">
          {product.badge}
        </span>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <StarRating rating={product.rating} count={product.reviews} />
        <h3 className="font-semibold text-gray-800 mt-2 mb-1">{product.name}</h3>
        <p className="text-xs text-gray-400 mb-3 line-clamp-1">{product.subtitle}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {weightOptions.map((w) => (
            <button
              key={w}
              onClick={() => setSelectedWeight(w)}
              className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold transition-all ${
                selectedWeight === w
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-gray-200 text-gray-500 hover:border-emerald-500 hover:text-emerald-600'
              }`}
            >
              {w === '2kg' ? '2kg Family' : w}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-emerald-700 font-bold text-lg">₹{price}</span>
            <span className="text-gray-400 text-xs line-through ml-1">₹{oldPrice}</span>
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
              added
                ? 'bg-green-500 text-white'
                : 'bg-emerald-700 text-white hover:bg-emerald-800'
            }`}
          >
            {added ? <CheckCircle className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
            {added ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SuperFruits() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-emerald-700 text-xs font-semibold tracking-widest uppercase mb-1">
              Popular Cuts
            </p>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Fresh Chicken Cuts
            </h2>
            <p className="text-gray-500 text-sm max-w-md">
              Premium quality chicken cuts, hygienically processed and packed fresh daily for your family.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:border-emerald-600 hover:text-emerald-700 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-full bg-emerald-700 text-white flex items-center justify-center hover:bg-emerald-800 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
