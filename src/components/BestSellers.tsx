import { useState } from 'react';
import { ShoppingCart, ChevronRight, CheckCircle, Star, Truck, Heart, Package } from 'lucide-react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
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
  badge?: string;
  inStock: boolean;
}

const weightOptions = ['250g', '500g', '750g', '1kg', '2kg'];
const weightMultipliers: Record<string, number> = {
  '250g': 0.5,
  '500g': 1,
  '750g': 1.5,
  '1kg': 2,
  '2kg': 3.5,
};

const bestSellers: Product[] = [
  {
    id: 1,
    name: 'Chicken Thigh Cut',
    subtitle: 'Tender juicy dark meat perfect for curries and roasting',
    basePrice: 229,
    oldBasePrice: 279,
    rating: 5,
    reviews: 54,
    image: meatImages.chickenLegs,
    inStock: true,
  },
  {
    id: 2,
    name: 'Chicken Curry Cut',
    subtitle: 'Traditional curry cut chicken pieces for home-style cooking',
    basePrice: 199,
    oldBasePrice: 249,
    rating: 4,
    reviews: 72,
    image: meatImages.chickenCurry,
    inStock: false,
  },
  {
    id: 3,
    name: 'Chicken Breast Cut',
    subtitle: 'Boneless premium breast pieces for grilling',
    basePrice: 249,
    oldBasePrice: 299,
    rating: 5,
    reviews: 124,
    image: meatImages.chickenBreast,
    inStock: true,
  },
];

const stats = [
  { icon: CheckCircle, value: '100%', label: 'Farm Fresh' },
  { icon: Star, value: '4.8★', label: 'Avg. Rating' },
  { icon: Truck, value: '30min', label: 'Delivery' },
];

function BestSellerCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const { addItem: wishlistAdd, removeItem: wishlistRemove, isWishlisted } = useWishlist();
  const [selectedWeight, setSelectedWeight] = useState('500g');
  const [added, setAdded] = useState(false);
  const price = Math.round(product.basePrice * weightMultipliers[selectedWeight]);
  const oldPrice = Math.round(product.oldBasePrice * weightMultipliers[selectedWeight]);
  const wishlisted = isWishlisted(`chicken-${product.id}`);

  function handleAdd() {
    if (!product.inStock) return;
    addItem({
      name: product.name,
      description: `${selectedWeight} | ${product.subtitle.split(' ').slice(0, 4).join(' ')}`,
      price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function toggleWishlist() {
    const id = `chicken-${product.id}`;
    if (wishlisted) {
      wishlistRemove(id);
    } else {
      wishlistAdd({
        id,
        name: product.name,
        subtitle: `${selectedWeight} | ${product.subtitle.split(' ').slice(0, 4).join(' ')}`,
        price,
        oldPrice,
        image: product.image,
        badge: product.badge,
        category: 'chicken',
        inStock: product.inStock,
      });
    }
  }

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative bg-gray-50 h-44 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${!product.inStock ? 'grayscale opacity-60' : ''}`}
        />
        {/* Out of Stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 flex items-end justify-center pb-3 bg-black/10">
            <span className="bg-gray-800/80 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <Package className="w-3.5 h-3.5" />
              Out of Stock
            </span>
          </div>
        )}
        {/* Wishlist button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 transition-colors ${wishlisted ? 'fill-rose-500 text-rose-500' : 'text-gray-400 hover:text-rose-400'}`} />
        </button>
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
          {product.inStock ? (
            <span className="text-xs text-green-600 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
              In Stock
            </span>
          ) : (
            <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full inline-block" />
              Out of Stock
            </span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`w-full flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
            !product.inStock
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : added
              ? 'bg-green-500 text-white'
              : 'border border-rose-600 text-rose-700 hover:bg-rose-600 hover:text-white'
          }`}
        >
          {!product.inStock ? (
            <><Package className="w-3.5 h-3.5" /> Unavailable</>
          ) : added ? (
            <><CheckCircle className="w-3.5 h-3.5" /> Added!</>
          ) : (
            <><ShoppingCart className="w-3.5 h-3.5" /> Add to Cart</>
          )}
        </button>
      </div>
    </div>
  );
}

export default function BestSellers() {
  const scrollToAllChickenCuts = () => {
    const element = document.querySelector('[data-section="all-chicken-cuts"]');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToBestSellers = () => {
    const element = document.querySelector('[data-section="chicken-best-sellers"]');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white" data-section="chicken-best-sellers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-rose-600 text-xs font-semibold tracking-widest uppercase mb-1">Top Picks</p>
            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Best Seller Cuts</h2>
            <p className="text-gray-500 text-sm max-w-md">
              Our most loved chicken cuts — ordered thousands of times and rated by happy customers.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700">
                  <stat.icon className="h-3.5 w-3.5" />
                  <span>{stat.value}</span>
                  <span className="text-rose-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <button onClick={scrollToBestSellers} className="hidden md:flex items-center gap-1 text-rose-600 text-sm font-semibold hover:text-rose-700 transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-5">
          {bestSellers.map((product) => (
            <BestSellerCard key={product.id} product={product} />
          ))}
        </div>

        <div className="relative rounded-2xl overflow-hidden h-32 bg-rose-900">
          <img
            src="https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Fresh chicken"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-rose-950/90 to-rose-700/60" />
          <div className="relative z-10 flex h-full flex-col items-start justify-center gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-rose-200 text-xs font-medium tracking-widest uppercase">Hygienically Packed</p>
              <h3 className="font-playfair text-2xl font-bold text-white">Premium Chicken</h3>
            </div>
            <button onClick={scrollToAllChickenCuts} className="bg-white text-rose-800 text-xs font-bold px-5 py-2.5 rounded-full hover:bg-rose-50 transition-colors">
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
