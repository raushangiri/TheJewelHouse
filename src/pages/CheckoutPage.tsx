import { useState } from 'react';
import { Link } from 'react-router';
import { Check, Lock, CreditCard, Smartphone } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

const steps = ['Shipping', 'Payment', 'Review'];

export function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Form states
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });

  const [paymentInfo, setPaymentInfo] = useState({
    paymentMethod: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    giftPackaging: false,
    insurance: false,
  });

  const shipping = cartTotal > 500 ? 0 : 25;
  const tax = Math.round(cartTotal * 0.08);
  const insuranceCost = paymentInfo.insurance ? 49 : 0;
  const giftPackagingCost = paymentInfo.giftPackaging ? 15 : 0;
  const total = cartTotal + shipping + tax + insuranceCost + giftPackagingCost;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#FFFFF0] flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center p-8"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-white" />
          </div>
          <h1 className="text-4xl font-serif italic text-[#333333] mb-4">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 mb-2">
            Thank you for your purchase. Your order number is <strong>#JH{Math.floor(Math.random() * 100000)}</strong>
          </p>
          <p className="text-gray-600 mb-8">
            We've sent a confirmation email to {shippingInfo.email}
          </p>

          <div className="bg-white rounded-lg p-6 mb-8 text-left">
            <h3 className="text-lg text-[#333333] mb-4">What's Next?</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#D4AF37] text-white rounded-full flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="text-[#333333] mb-1">Order Processing</h4>
                  <p className="text-sm text-gray-600">We'll process your order within 1-2 business days</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#D4AF37] text-white rounded-full flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-[#333333] mb-1">Quality Check</h4>
                  <p className="text-sm text-gray-600">Each piece undergoes rigorous quality inspection</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-[#D4AF37] text-white rounded-full flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-[#333333] mb-1">Shipping</h4>
                  <p className="text-sm text-gray-600">Delivered within 5-7 business days with tracking</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/account"
              className="bg-[#D4AF37] text-white px-8 py-3 rounded-lg hover:bg-[#C5A028] transition-all"
            >
              Track Order
            </Link>
            <Link
              to="/products/all"
              className="bg-white border border-[#D4AF37] text-[#D4AF37] px-8 py-3 rounded-lg hover:bg-[#D4AF37]/10 transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      <div className="bg-white py-12 border-b border-[#D4AF37]/20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif italic text-[#333333] mb-6">Secure Checkout</h1>
          
          {/* Progress Steps */}
          <div className="flex items-center justify-center max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center transition-all mb-2
                      ${index <= currentStep
                        ? 'bg-[#D4AF37] text-white'
                        : 'bg-gray-200 text-gray-500'
                      }
                    `}
                  >
                    {index < currentStep ? <Check size={20} /> : index + 1}
                  </div>
                  <span className={`text-sm ${index <= currentStep ? 'text-[#D4AF37]' : 'text-gray-500'}`}>
                    {step}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 ${index < currentStep ? 'bg-[#D4AF37]' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg p-8 shadow-sm">
              {/* Step 1: Shipping */}
              {currentStep === 0 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-2xl text-[#333333] mb-6">Shipping Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">First Name *</label>
                      <input
                        type="text"
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">Last Name *</label>
                      <input
                        type="text"
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm text-[#333333] mb-2">Email Address *</label>
                      <input
                        type="email"
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm text-[#333333] mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm text-[#333333] mb-2">Street Address *</label>
                      <input
                        type="text"
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">City *</label>
                      <input
                        type="text"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">State *</label>
                      <input
                        type="text"
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">ZIP Code *</label>
                      <input
                        type="text"
                        value={shippingInfo.zip}
                        onChange={(e) => setShippingInfo({...shippingInfo, zip: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">Country *</label>
                      <select
                        value={shippingInfo.country}
                        onChange={(e) => setShippingInfo({...shippingInfo, country: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-2xl text-[#333333] mb-6">Payment Method</h2>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <button
                      onClick={() => setPaymentInfo({...paymentInfo, paymentMethod: 'card'})}
                      className={`
                        p-4 border-2 rounded-lg transition-all flex flex-col items-center gap-2
                        ${paymentInfo.paymentMethod === 'card'
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      <CreditCard size={24} />
                      <span className="text-sm">Card</span>
                    </button>
                    <button
                      onClick={() => setPaymentInfo({...paymentInfo, paymentMethod: 'upi'})}
                      className={`
                        p-4 border-2 rounded-lg transition-all flex flex-col items-center gap-2
                        ${paymentInfo.paymentMethod === 'upi'
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      <Smartphone size={24} />
                      <span className="text-sm">UPI</span>
                    </button>
                    <button
                      onClick={() => setPaymentInfo({...paymentInfo, paymentMethod: 'emi'})}
                      className={`
                        p-4 border-2 rounded-lg transition-all flex flex-col items-center gap-2
                        ${paymentInfo.paymentMethod === 'emi'
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      <CreditCard size={24} />
                      <span className="text-sm">EMI</span>
                    </button>
                  </div>

                  {paymentInfo.paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-[#333333] mb-2">Card Number *</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          value={paymentInfo.cardNumber}
                          onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#333333] mb-2">Cardholder Name *</label>
                        <input
                          type="text"
                          value={paymentInfo.cardName}
                          onChange={(e) => setPaymentInfo({...paymentInfo, cardName: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-[#333333] mb-2">Expiry Date *</label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            value={paymentInfo.expiryDate}
                            onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-[#333333] mb-2">CVV *</label>
                          <input
                            type="text"
                            placeholder="123"
                            value={paymentInfo.cvv}
                            onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 space-y-3">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={paymentInfo.giftPackaging}
                        onChange={(e) => setPaymentInfo({...paymentInfo, giftPackaging: e.target.checked})}
                        className="mt-1 accent-[#D4AF37]"
                      />
                      <div>
                        <span className="text-[#333333]">Add Premium Gift Packaging</span>
                        <p className="text-sm text-gray-600">Luxury box with ribbon (+$15)</p>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={paymentInfo.insurance}
                        onChange={(e) => setPaymentInfo({...paymentInfo, insurance: e.target.checked})}
                        className="mt-1 accent-[#D4AF37]"
                      />
                      <div>
                        <span className="text-[#333333]">Add Shipping Insurance</span>
                        <p className="text-sm text-gray-600">Protect your purchase (+$49)</p>
                      </div>
                    </label>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <h2 className="text-2xl text-[#333333] mb-6">Review Order</h2>
                  
                  <div className="space-y-6">
                    {/* Shipping Address */}
                    <div>
                      <h3 className="text-lg text-[#333333] mb-3">Shipping Address</h3>
                      <div className="bg-[#F5F5DC] p-4 rounded-lg">
                        <p className="text-[#333333]">{shippingInfo.firstName} {shippingInfo.lastName}</p>
                        <p className="text-gray-600">{shippingInfo.address}</p>
                        <p className="text-gray-600">{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zip}</p>
                        <p className="text-gray-600">{shippingInfo.country}</p>
                        <p className="text-gray-600 mt-2">{shippingInfo.email}</p>
                        <p className="text-gray-600">{shippingInfo.phone}</p>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div>
                      <h3 className="text-lg text-[#333333] mb-3">Order Items</h3>
                      <div className="space-y-3">
                        {cart.map(item => (
                          <div key={item.id} className="flex gap-4 bg-[#F5F5DC] p-4 rounded-lg">
                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                            <div className="flex-1">
                              <h4 className="text-[#333333]">{item.name}</h4>
                              <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                              {item.metalType && <p className="text-sm text-gray-600">{item.metalType} {item.karat}</p>}
                            </div>
                            <div className="text-[#D4AF37]">${(item.price * item.quantity).toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className={`
                    px-6 py-3 rounded-lg transition-all
                    ${currentStep === 0
                      ? 'opacity-50 cursor-not-allowed bg-gray-200'
                      : 'bg-white border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white'
                    }
                  `}
                >
                  Back
                </button>
                {currentStep < steps.length - 1 ? (
                  <button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="px-6 py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C5A028] transition-all"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    className="px-6 py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C5A028] transition-all flex items-center gap-2"
                  >
                    <Lock size={20} />
                    Place Order
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
              <h2 className="text-xl text-[#333333] mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-[#333333]">${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-[#333333]">{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-[#333333]">${tax.toLocaleString()}</span>
                </div>
                {paymentInfo.insurance && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Insurance</span>
                    <span className="text-[#333333]">${insuranceCost}</span>
                  </div>
                )}
                {paymentInfo.giftPackaging && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gift Packaging</span>
                    <span className="text-[#333333]">${giftPackagingCost}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-gray-200 flex justify-between text-lg">
                  <span className="text-[#333333]">Total</span>
                  <span className="text-[#D4AF37]">${total.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-sm">
                <div className="flex items-center gap-2 text-green-800 mb-2">
                  <Lock size={16} />
                  <span>Secure Checkout</span>
                </div>
                <p className="text-xs text-gray-600">
                  Your payment information is encrypted and secure
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
