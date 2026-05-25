import { Heart, ShoppingCart, Trash2, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();
  const navigate = useNavigate();

  function handleAddToCart(item: typeof items[0]) {
    if (!item.inStock) return;
    addItem({
      name: item.name,
      description: item.subtitle,
      price: item.price,
      image: item.image,
      badge: item.badge,
    });
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
          </div>
          <div>
            <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900">My Wishlist</h1>
            <p className="text-sm text-gray-500">{items.length} {items.length === 1 ? 'item' : 'items'} saved</p>
          </div>
        </div>

        {/* Empty State */}
        {items.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mb-5">
              <Heart className="w-10 h-10 text-rose-300" />
            </div>
            <h2 className="font-playfair text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 text-sm max-w-xs mb-8">
              Save your favourite products here to easily find them later.
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-emerald-700 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-emerald-800 transition-colors"
            >
              Start Shopping
            </button>
          </div>
        )}

        {/* Wishlist Grid */}
        {items.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
                {/* Image */}
                <div className="relative h-44 bg-gray-50 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${!item.inStock ? 'grayscale opacity-60' : ''}`}
                  />
                  {/* Badge */}
                  {item.badge && item.inStock && (
                    <span className="absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white shadow">
                      {item.badge}
                    </span>
                  )}
                  {/* Out of Stock overlay */}
                  {!item.inStock && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <span className="bg-gray-800/80 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5" />
                        Out of Stock
                      </span>
                    </div>
                  )}
                  {/* Remove from wishlist */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="absolute top-3 right-3 z-10 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-rose-50 transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-4">
                  <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    item.category === 'chicken' ? 'bg-rose-50 text-rose-600' :
                    item.category === 'fruit' ? 'bg-green-50 text-green-600' :
                    'bg-teal-50 text-teal-600'
                  }`}>
                    {item.category}
                  </span>
                  <h3 className="font-semibold text-gray-800 text-sm mt-2 mb-0.5">{item.name}</h3>
                  <p className="text-xs text-gray-400 mb-3 line-clamp-1">{item.subtitle}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className={`font-bold ${
                        item.category === 'chicken' ? 'text-rose-700' :
                        item.category === 'fruit' ? 'text-green-700' : 'text-teal-700'
                      }`}>₹{item.price}</span>
                      <span className="text-gray-400 text-xs line-through ml-1.5">₹{item.oldPrice}</span>
                    </div>
                    {item.inStock ? (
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
                    onClick={() => handleAddToCart(item)}
                    disabled={!item.inStock}
                    className={`w-full flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
                      !item.inStock
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : item.category === 'chicken'
                        ? 'border border-rose-600 text-rose-700 hover:bg-rose-600 hover:text-white'
                        : item.category === 'fruit'
                        ? 'border border-green-600 text-green-700 hover:bg-green-600 hover:text-white'
                        : 'border border-teal-600 text-teal-700 hover:bg-teal-600 hover:text-white'
                    }`}
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    {item.inStock ? 'Add to Cart' : 'Notify When Available'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
