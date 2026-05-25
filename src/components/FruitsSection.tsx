import { useState } from 'react';
import { ShoppingCart, ChevronRight, CheckCircle, Star, Truck, Leaf, Heart, Package } from 'lucide-react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import pomegranateImg from '../assets/pomegranate.png';

interface FruitProduct {
  id: number;
  name: string;
  subtitle: string;
  pricePerKg: number;
  oldPricePerKg: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  origin: string;
  inStock: boolean;
}

const weightOptions = ['250g', '500g', '1kg', '2kg', '5kg'];
const weightMultipliers: Record<string, number> = {
  '250g': 0.25,
  '500g': 0.5,
  '1kg': 1,
  '2kg': 2,
  '5kg': 5,
};

const fruitProducts: FruitProduct[] = [
  {
    id: 1,
    name: 'Alphonso Mangoes',
    subtitle: 'Premium Devgad Alphonso, naturally ripened & sweet',
    pricePerKg: 320,
    oldPricePerKg: 420,
    rating: 5,
    reviews: 214,
    badge: 'Seasonal',
    image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=600&auto=format&fit=crop',
    origin: 'Devgad, Maharashtra',
    inStock: true,
  },
  {
    id: 2,
    name: 'Watermelon',
    subtitle: 'Crisp, sweet seedless watermelon — summer essential',
    pricePerKg: 25,
    oldPricePerKg: 40,
    rating: 4,
    reviews: 88,
    image: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?q=80&w=600&auto=format&fit=crop',
    origin: 'Nalgonda, Telangana',
    inStock: true,
  },
  {
    id: 3,
    name: 'Strawberries',
    subtitle: 'Fresh plump strawberries, naturally sweet & tangy',
    pricePerKg: 180,
    oldPricePerKg: 240,
    rating: 5,
    reviews: 132,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?q=80&w=600&auto=format&fit=crop',
    origin: 'Mahabaleshwar, Maharashtra',
    inStock: true,
  },
  {
    id: 4,
    name: 'Pomegranate',
    subtitle: 'Ruby-red juicy pomegranate, rich in antioxidants',
    pricePerKg: 140,
    oldPricePerKg: 180,
    rating: 4,
    reviews: 76,
    image: pomegranateImg,
    origin: 'Solapur, Maharashtra',
    inStock: true,
  },
  {
    id: 5,
    name: 'Bananas',
    subtitle: 'Robusta bananas — naturally ripe, great for smoothies',
    pricePerKg: 42,
    oldPricePerKg: 55,
    rating: 4,
    reviews: 195,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?q=80&w=600&auto=format&fit=crop',
    origin: 'Jalgaon, Maharashtra',
    inStock: true,
  },
  {
    id: 6,
    name: 'Dragon Fruit',
    subtitle: 'Exotic dragon fruit, vibrant and nutrient-dense',
    pricePerKg: 220,
    oldPricePerKg: 280,
    rating: 5,
    reviews: 54,
    image: 'https://images.unsplash.com/photo-1527325678964-54921661f888?q=80&w=600&auto=format&fit=crop',
    origin: 'Andhra Pradesh',
    inStock: false,
  },
];

const fruitStats = [
  { icon: Leaf, value: '100%', label: 'Natural' },
  { icon: Star, value: '4.9★', label: 'Avg. Rating' },
  { icon: Truck, value: 'Daily', label: 'Sourced Fresh' },
];

function FruitCard({ product }: { product: FruitProduct }) {
  const { addItem } = useCart();
  const { addItem: wishlistAdd, removeItem: wishlistRemove, isWishlisted } = useWishlist();
  const [selectedWeight, setSelectedWeight] = useState('1kg');
  const [added, setAdded] = useState(false);
  const price = Math.round(product.pricePerKg * weightMultipliers[selectedWeight]);
  const oldPrice = Math.round(product.oldPricePerKg * weightMultipliers[selectedWeight]);
  const wishlisted = isWishlisted(`fruit-${product.id}`);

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
    const id = `fruit-${product.id}`;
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
        category: 'fruit',
        inStock: product.inStock,
      });
    }
  }

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative bg-gray-50 h-44 overflow-hidden">
        {product.badge && product.inStock && (
          <span className="absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow">
            {product.badge}
          </span>
        )}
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
        <p className="text-xs text-gray-400 mb-1 line-clamp-1">{product.subtitle}</p>
        <p className="text-xs text-green-600 font-medium mb-3 flex items-center gap-1">
          <Leaf className="w-3 h-3" /> {product.origin}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {weightOptions.map((w) => (
            <button
              key={w}
              onClick={() => setSelectedWeight(w)}
              className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold transition-all ${
                selectedWeight === w
                  ? 'border-green-600 bg-green-600 text-white'
                  : 'border-gray-200 text-gray-500 hover:border-green-400 hover:text-green-500'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-green-700 font-bold">₹{price}</span>
            <span className="text-gray-400 text-xs line-through ml-1">₹{oldPrice}</span>
            <span className="text-gray-400 text-[10px] ml-1">/ {selectedWeight}</span>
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
              : 'border border-green-600 text-green-700 hover:bg-green-600 hover:text-white'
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

export default function FruitsSection() {
  const bestSellerFruits = fruitProducts.slice(0, 3); // First 3 as best sellers
  const allFruits = fruitProducts;

  const scrollToBestSellers = () => {
    const element = document.querySelector('[data-section="fruit-best-sellers"]');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      {/* Section Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-green-700 via-green-600 to-lime-500 p-8 sm:p-10">
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1619566636858-adf3ef46400b?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-green-200 text-xs font-semibold tracking-widest uppercase mb-1">🍎 Daily Handpicked</p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-2">Fresh Fruits</h2>
              <p className="text-green-100 text-sm max-w-md">
                Seasonal fruits sourced directly from farms — no middlemen, no cold storage. Pure freshness on your plate.
              </p>
            </div>
            <div className="flex gap-4">
              {fruitStats.map((stat) => (
                <div key={stat.label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 min-w-[80px]">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-1">
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-lg font-bold text-white">{stat.value}</div>
                  <div className="text-[10px] text-green-100 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Best Seller Section */}
        <div data-section="fruit-best-sellers" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-green-600 text-xs font-semibold tracking-widest uppercase mb-1">Top Picks</p>
            <h3 className="font-playfair text-2xl font-bold text-gray-900">Best Seller</h3>
          </div>
          <button className="hidden md:flex items-center gap-1 text-green-600 text-sm font-semibold hover:text-green-700 transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 mb-12">
          {bestSellerFruits.map((product) => (
            <FruitCard key={product.id} product={product} />
          ))}
        </div>

        {/* Order Now Banner */}
        <div className="relative rounded-2xl overflow-hidden h-28 bg-green-700 mb-12">
          <img
            src="https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=1200&auto=format&fit=crop"
            alt="fresh fruits"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/90 to-green-600/60" />
          <div className="relative z-10 flex h-full flex-col items-start justify-center gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-green-200 text-xs font-medium tracking-widest uppercase">Seasonal Specials</p>
              <h3 className="font-playfair text-2xl font-bold text-white">Fresh Fruit Baskets</h3>
            </div>
            <button onClick={scrollToBestSellers} className="bg-white text-green-700 text-xs font-bold px-5 py-2.5 rounded-full hover:bg-green-50 transition-colors whitespace-nowrap">
              Order Now
            </button>
          </div>
        </div>

        {/* All Fruits Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-green-600 text-xs font-semibold tracking-widest uppercase mb-1">Complete Range</p>
            <h3 className="font-playfair text-2xl font-bold text-gray-900">All Fruits</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 mb-8">
          {allFruits.map((product) => (
            <FruitCard key={product.id} product={product} />
          ))}
        </div>


      </div>
    </section>
  );
}
