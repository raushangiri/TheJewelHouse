import { useState } from 'react';
import { Package, Heart, User, MapPin, Gift, Award, Settings } from 'lucide-react';
import { Link } from 'react-router';

const tabs = [
  { id: 'orders', name: 'Orders', icon: Package },
  { id: 'wishlist', name: 'Wishlist', icon: Heart },
  { id: 'profile', name: 'Profile', icon: User },
  { id: 'addresses', name: 'Addresses', icon: MapPin },
  { id: 'designs', name: 'Saved Designs', icon: Gift },
  { id: 'rewards', name: 'Rewards', icon: Award },
];

const mockOrders = [
  {
    id: 'JH87234',
    date: 'February 10, 2026',
    status: 'Delivered',
    total: 2499,
    items: [
      {
        name: 'Classic Solitaire Diamond Ring',
        image: 'https://images.unsplash.com/photo-1666210508877-10798b0622b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwc29saXRhaXJlJTIwcmluZ3xlbnwxfHx8fDE3NzA5NjUxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      }
    ]
  },
  {
    id: 'JH86521',
    date: 'January 28, 2026',
    status: 'In Transit',
    total: 1599,
    items: [
      {
        name: 'Diamond Pendant',
        image: 'https://images.unsplash.com/photo-1583937443351-f2f669fbe2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcGVuZGFudCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA4NjU1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      }
    ]
  },
  {
    id: 'JH85892',
    date: 'January 15, 2026',
    status: 'Processing',
    total: 3799,
    items: [
      {
        name: 'Elegant Diamond Necklace',
        image: 'https://images.unsplash.com/photo-1762505464426-7467c051ea76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc3MDk2NTE3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      }
    ]
  },
];

const mockWishlist = [
  {
    id: 1,
    name: 'Gold Stud Earrings',
    price: 899,
    image: 'https://images.unsplash.com/photo-1767210338407-54b9264c326b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODkzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    inStock: true,
  },
  {
    id: 2,
    name: 'Gold Bracelet',
    price: 2199,
    image: 'https://images.unsplash.com/photo-1767921777873-81818b812a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc3MDkzMjEzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    inStock: true,
  },
];

export function AccountDashboard() {
  const [activeTab, setActiveTab] = useState('orders');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'In Transit': return 'bg-blue-100 text-blue-800';
      case 'Processing': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      <div className="bg-white py-12 border-b border-[#D4AF37]/20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif italic text-[#333333]">My Account</h1>
          <p className="text-gray-600 mt-2">Welcome back, Sarah!</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg p-4 shadow-sm sticky top-24">
              <nav className="space-y-2">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`
                        w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left
                        ${activeTab === tab.id
                          ? 'bg-[#D4AF37] text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                        }
                      `}
                    >
                      <Icon size={20} />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700 text-left">
                  <Settings size={20} />
                  <span>Settings</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="text-2xl text-[#333333] mb-6">Order History</h2>
                {mockOrders.map(order => (
                  <div key={order.id} className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Order #{order.id}</p>
                        <p className="text-sm text-gray-500">{order.date}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <span className="text-[#D4AF37]">${order.total.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4">
                          <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                          <span className="text-[#333333]">{item.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <button className="px-4 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C5A028] transition-all">
                        Track Order
                      </button>
                      <button className="px-4 py-2 border border-[#D4AF37] text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-all">
                        View Details
                      </button>
                      {order.status === 'Delivered' && (
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-all">
                          Return/Exchange
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-2xl text-[#333333] mb-6">My Wishlist</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {mockWishlist.map(item => (
                    <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm group">
                      <Link to={`/product/${item.id}`} className="block relative aspect-square overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white text-lg">Out of Stock</span>
                          </div>
                        )}
                      </Link>
                      <div className="p-4">
                        <h3 className="text-[#333333] mb-2">{item.name}</h3>
                        <div className="flex items-center justify-between">
                          <p className="text-[#D4AF37] text-xl">${item.price.toLocaleString()}</p>
                          <button className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                            <Heart size={20} className="fill-current" />
                          </button>
                        </div>
                        <button className="w-full mt-3 bg-[#D4AF37] text-white py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <h2 className="text-2xl text-[#333333] mb-6">Personal Information</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="Sarah"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-[#333333] mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Johnson"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-[#333333] mb-2">Email Address</label>
                    <input
                      type="email"
                      defaultValue="sarah.johnson@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-[#333333] mb-2">Phone Number</label>
                    <input
                      type="tel"
                      defaultValue="+1 (555) 123-4567"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <button className="bg-[#D4AF37] text-white px-6 py-3 rounded-lg hover:bg-[#C5A028] transition-all">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-[#333333]">Saved Addresses</h2>
                  <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                    + Add New Address
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-6 shadow-sm border-2 border-[#D4AF37]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs bg-[#D4AF37] text-white px-2 py-1 rounded">Default</span>
                      <button className="text-sm text-[#D4AF37]">Edit</button>
                    </div>
                    <p className="text-[#333333] mb-1">Sarah Johnson</p>
                    <p className="text-gray-600 text-sm">123 Diamond Street</p>
                    <p className="text-gray-600 text-sm">New York, NY 10001</p>
                    <p className="text-gray-600 text-sm">United States</p>
                    <p className="text-gray-600 text-sm mt-2">+1 (555) 123-4567</p>
                  </div>
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-3">
                      <span></span>
                      <button className="text-sm text-[#D4AF37]">Edit</button>
                    </div>
                    <p className="text-[#333333] mb-1">Sarah Johnson</p>
                    <p className="text-gray-600 text-sm">456 Ruby Avenue</p>
                    <p className="text-gray-600 text-sm">Los Angeles, CA 90001</p>
                    <p className="text-gray-600 text-sm">United States</p>
                    <p className="text-gray-600 text-sm mt-2">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            )}

            {/* Rewards Tab */}
            {activeTab === 'rewards' && (
              <div className="space-y-6">
                <h2 className="text-2xl text-[#333333]">Loyalty Rewards</h2>
                
                <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] rounded-lg p-8 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm opacity-90">Current Tier</p>
                      <p className="text-3xl font-serif italic">Gold Member</p>
                    </div>
                    <Award size={48} />
                  </div>
                  <div className="mb-6">
                    <p className="text-sm opacity-90 mb-2">Points Balance</p>
                    <p className="text-4xl">2,450 pts</p>
                  </div>
                  <div className="bg-white/20 rounded-full h-2 mb-2">
                    <div className="bg-white rounded-full h-2" style={{ width: '65%' }} />
                  </div>
                  <p className="text-sm opacity-90">550 points until Platinum tier</p>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg text-[#333333] mb-4">Your Benefits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Award size={20} className="text-[#D4AF37]" />
                      </div>
                      <div>
                        <h4 className="text-[#333333] mb-1">5% Cashback</h4>
                        <p className="text-sm text-gray-600">On all purchases</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Gift size={20} className="text-[#D4AF37]" />
                      </div>
                      <div>
                        <h4 className="text-[#333333] mb-1">Birthday Gift</h4>
                        <p className="text-sm text-gray-600">Special surprise every year</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <Package size={20} className="text-[#D4AF37]" />
                      </div>
                      <div>
                        <h4 className="text-[#333333] mb-1">Priority Shipping</h4>
                        <p className="text-sm text-gray-600">Free express delivery</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <User size={20} className="text-[#D4AF37]" />
                      </div>
                      <div>
                        <h4 className="text-[#333333] mb-1">Personal Shopper</h4>
                        <p className="text-sm text-gray-600">Dedicated support</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg text-[#333333] mb-4">Redeem Points</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="text-[#333333]">$25 Off Coupon</p>
                        <p className="text-sm text-gray-600">500 points</p>
                      </div>
                      <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                        Redeem
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="text-[#333333]">$50 Off Coupon</p>
                        <p className="text-sm text-gray-600">1000 points</p>
                      </div>
                      <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                        Redeem
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="text-[#333333]">$100 Off Coupon</p>
                        <p className="text-sm text-gray-600">2000 points</p>
                      </div>
                      <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                        Redeem
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Saved Designs Tab */}
            {activeTab === 'designs' && (
              <div>
                <h2 className="text-2xl text-[#333333] mb-6">Saved Custom Designs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="aspect-square bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                      <span className="text-gray-400">Design Preview</span>
                    </div>
                    <h3 className="text-[#333333] mb-2">Custom Engagement Ring</h3>
                    <p className="text-sm text-gray-600 mb-3">Saved on January 20, 2026</p>
                    <div className="space-y-2 text-sm text-gray-700 mb-4">
                      <p>• Round Diamond, 1.0 ct</p>
                      <p>• 18K Yellow Gold</p>
                      <p>• Estimated: $5,200</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-[#D4AF37] text-white py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                        Continue Design
                      </button>
                      <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
