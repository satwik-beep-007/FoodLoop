import { useState } from 'react';
import { ShoppingCart, ChevronRight, CheckCircle, Star, Truck, Sprout, Heart, Package } from 'lucide-react';
import StarRating from './StarRating';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import zucchiniImg from '../assets/zucchini.png';

interface VegProduct {
  id: number;
  name: string;
  subtitle: string;
  pricePerKg: number;
  oldPricePerKg: number;
  unit: string; // 'kg' | 'bunch' | 'piece'
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  origin: string;
  isOrganic: boolean;
  inStock: boolean;
}

const weightOptions = ['250g', '500g', '1kg', '2kg'];
const weightMultipliers: Record<string, number> = {
  '250g': 0.25,
  '500g': 0.5,
  '1kg': 1,
  '2kg': 2,
};

const vegProducts: VegProduct[] = [
  {
    id: 1,
    name: 'Baby Spinach',
    subtitle: 'Tender baby spinach leaves, washed & ready to eat',
    pricePerKg: 80,
    oldPricePerKg: 110,
    unit: 'kg',
    rating: 5,
    reviews: 167,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=600&auto=format&fit=crop',
    origin: 'Ooty, Tamil Nadu',
    isOrganic: true,
    inStock: true,
  },
  {
    id: 2,
    name: 'Broccoli',
    subtitle: 'Farm-fresh broccoli, dense florets rich in vitamins',
    pricePerKg: 120,
    oldPricePerKg: 160,
    unit: 'kg',
    rating: 4,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?q=80&w=600&auto=format&fit=crop',
    origin: 'Ooty, Tamil Nadu',
    isOrganic: false,
    inStock: false,
  },
  {
    id: 3,
    name: 'Cherry Tomatoes',
    subtitle: 'Sweet cherry tomatoes, perfect for salads & pasta',
    pricePerKg: 95,
    oldPricePerKg: 130,
    unit: 'kg',
    rating: 5,
    reviews: 203,
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?q=80&w=600&auto=format&fit=crop',
    origin: 'Nashik, Maharashtra',
    isOrganic: false,
    inStock: true,
  },
  {
    id: 4,
    name: 'Capsicum Mix',
    subtitle: 'Tri-color bell peppers — red, yellow & green',
    pricePerKg: 145,
    oldPricePerKg: 190,
    unit: 'kg',
    rating: 4,
    reviews: 74,
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?q=80&w=600&auto=format&fit=crop',
    origin: 'Himachal Pradesh',
    isOrganic: false,
    inStock: true,
  },
  {
    id: 5,
    name: 'Onions',
    subtitle: 'Red onions, strong flavour for everyday cooking',
    pricePerKg: 35,
    oldPricePerKg: 50,
    unit: 'kg',
    rating: 4,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=600&auto=format&fit=crop',
    origin: 'Nashik, Maharashtra',
    isOrganic: false,
    inStock: true,
  },
  {
    id: 6,
    name: 'Zucchini',
    subtitle: 'Tender green zucchini, ideal for grilling and stir fry',
    pricePerKg: 110,
    oldPricePerKg: 150,
    unit: 'kg',
    rating: 4,
    reviews: 48,
    image: zucchiniImg,
    origin: 'Punjab',
    isOrganic: true,
    inStock: true,
  },
];

const vegStats = [
  { icon: Sprout, value: 'Organic', label: 'Certified' },
  { icon: Star, value: '4.8★', label: 'Avg. Rating' },
  { icon: Truck, value: 'Zero', label: 'Cold Storage' },
];

function VegCard({ product }: { product: VegProduct }) {
  const { addItem } = useCart();
  const { addItem: wishlistAdd, removeItem: wishlistRemove, isWishlisted } = useWishlist();
  const [selectedWeight, setSelectedWeight] = useState('1kg');
  const [added, setAdded] = useState(false);
  const price = Math.round(product.pricePerKg * weightMultipliers[selectedWeight]);
  const oldPrice = Math.round(product.oldPricePerKg * weightMultipliers[selectedWeight]);
  const wishlisted = isWishlisted(`veg-${product.id}`);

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
    const id = `veg-${product.id}`;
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
        category: 'vegetable',
        inStock: product.inStock,
      });
    }
  }

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="relative bg-gray-50 h-44 overflow-hidden">
        {product.badge && product.inStock && (
          <span className="absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-700 text-white shadow">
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
        <p className="text-xs text-teal-600 font-medium mb-3 flex items-center gap-1">
          <Sprout className="w-3 h-3" /> {product.origin}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {weightOptions.map((w) => (
            <button
              key={w}
              onClick={() => setSelectedWeight(w)}
              className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold transition-all ${
                selectedWeight === w
                  ? 'border-teal-600 bg-teal-600 text-white'
                  : 'border-gray-200 text-gray-500 hover:border-teal-400 hover:text-teal-500'
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-teal-700 font-bold">₹{price}</span>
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
              : 'border border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white'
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

export default function VegetablesSection() {
  const bestSellerVeggies = vegProducts.slice(0, 3); // First 3 as best sellers
  const allVeggies = vegProducts;

  const scrollToBestSellers = () => {
    const element = document.querySelector('[data-section="veggie-best-sellers"]');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      {/* Section Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-500 p-8 sm:p-10">
          <div className="absolute inset-0 opacity-10">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-teal-200 text-xs font-semibold tracking-widest uppercase mb-1">🥦 Zero Cold Storage</p>
              <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-white mb-2">Fresh Vegetables</h2>
              <p className="text-teal-100 text-sm max-w-md">
                Farm-to-table in under 24 hours. No cold storage, no preservatives — just crisp, clean vegetables as nature intended.
              </p>
            </div>
            <div className="flex gap-4">
              {vegStats.map((stat) => (
                <div key={stat.label} className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/20 min-w-[80px]">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-1">
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-sm font-bold text-white">{stat.value}</div>
                  <div className="text-[10px] text-teal-100 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Best Seller Section */}
        <div data-section="veggie-best-sellers" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-teal-600 text-xs font-semibold tracking-widest uppercase mb-1">Top Picks</p>
            <h3 className="font-playfair text-2xl font-bold text-gray-900">Best Seller</h3>
          </div>
          <button className="hidden md:flex items-center gap-1 text-teal-600 text-sm font-semibold hover:text-teal-700 transition-colors">
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {bestSellerVeggies.map((product) => (
            <VegCard key={product.id} product={product} />
          ))}
        </div>

        {/* Order Now Banner */}
        <div className="relative rounded-2xl overflow-hidden h-28 bg-teal-700 mb-12">
          <img
            src="https://images.unsplash.com/photo-1506484381205-f7945653044d?q=80&w=1200&auto=format&fit=crop"
            alt="fresh vegetables"
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-teal-600/60" />
          <div className="relative z-10 flex h-full flex-col items-start justify-center gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-teal-200 text-xs font-medium tracking-widest uppercase">Zero Cold Storage</p>
              <h3 className="font-playfair text-2xl font-bold text-white">Farm-to-Table Veggies</h3>
            </div>
            <button onClick={scrollToBestSellers} className="bg-white text-teal-700 text-xs font-bold px-5 py-2.5 rounded-full hover:bg-teal-50 transition-colors whitespace-nowrap">
              Order Now
            </button>
          </div>
        </div>

        {/* All Vegetables Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <p className="text-teal-600 text-xs font-semibold tracking-widest uppercase mb-1">Complete Range</p>
            <h3 className="font-playfair text-2xl font-bold text-gray-900">All Vegetables</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {allVeggies.map((product) => (
            <VegCard key={product.id} product={product} />
          ))}
        </div>


      </div>
    </section>
  );
}
