import { Link } from 'react-router';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  const shipping = cartTotal > 500 ? 0 : 25;
  const tax = Math.round(cartTotal * 0.08);
  const total = cartTotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFFFF0] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl text-[#333333] mb-2">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-6">Start adding some beautiful pieces to your collection</p>
          <Link
            to="/products/all"
            className="inline-block bg-[#D4AF37] text-white px-8 py-3 rounded-lg hover:bg-[#C5A028] transition-all"
          >
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      <div className="bg-white py-12 border-b border-[#D4AF37]/20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif italic text-[#333333]">Shopping Cart</h1>
          <p className="text-gray-600 mt-2">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-sm"
              >
                <div className="flex gap-6">
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                  </Link>

                  <div className="flex-1">
                    <Link to={`/product/${item.id}`}>
                      <h3 className="text-lg text-[#333333] mb-2 hover:text-[#D4AF37] transition-colors">
                        {item.name}
                      </h3>
                    </Link>
                    
                    <div className="space-y-1 text-sm text-gray-600 mb-4">
                      {item.metalType && <p>Metal: {item.metalType} {item.karat}</p>}
                      {item.size && <p>Size: {item.size}</p>}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="px-3 py-2 hover:bg-gray-100 transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 py-2 border-x border-gray-300 min-w-[3rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 hover:bg-gray-100 transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <p className="text-xl text-[#D4AF37]">
                          ${(item.price * item.quantity).toLocaleString()}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
              <h2 className="text-xl text-[#333333] mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-xs text-green-600 bg-green-50 p-2 rounded">
                    🎉 You qualify for free shipping!
                  </p>
                )}
                <div className="flex justify-between text-gray-700">
                  <span>Tax (8%)</span>
                  <span>${tax.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <div className="flex justify-between text-xl">
                    <span className="text-[#333333]">Total</span>
                    <span className="text-[#D4AF37]">${total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  to="/checkout"
                  className="block w-full bg-[#D4AF37] text-white py-4 rounded-lg hover:bg-[#C5A028] transition-all text-center flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={20} />
                </Link>
                <Link
                  to="/products/all"
                  className="block w-full bg-white border border-[#D4AF37] text-[#D4AF37] py-4 rounded-lg hover:bg-[#D4AF37]/10 transition-all text-center"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="mt-6 p-4 bg-[#F5F5DC] rounded-lg">
                <h3 className="text-sm text-[#333333] mb-3">Your Purchase Includes:</h3>
                <ul className="space-y-2 text-xs text-gray-700">
                  <li>✓ GIA/IGI Diamond Certification</li>
                  <li>✓ Lifetime Warranty</li>
                  <li>✓ Free Resizing (First Time)</li>
                  <li>✓ 100% Buyback Guarantee</li>
                  <li>✓ Luxury Gift Packaging</li>
                </ul>
              </div>

              {/* Coupon */}
              <div className="mt-6">
                <label className="block text-sm text-[#333333] mb-2">Have a coupon code?</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button className="px-6 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444] transition-all">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
