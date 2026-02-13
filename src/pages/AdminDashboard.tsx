import { useState } from 'react';
import {
  TrendingUp,
  Package,
  Users,
  DollarSign,
  ShoppingBag,
  Star,
  MessageSquare,
  Settings,
  BarChart3,
  FileText,
} from 'lucide-react';

const tabs = [
  { id: 'overview', name: 'Overview', icon: BarChart3 },
  { id: 'orders', name: 'Orders', icon: Package },
  { id: 'inventory', name: 'Inventory', icon: ShoppingBag },
  { id: 'customers', name: 'Customers', icon: Users },
  { id: 'custom-requests', name: 'Custom Requests', icon: MessageSquare },
  { id: 'campaigns', name: 'Campaigns', icon: FileText },
];

const recentOrders = [
  { id: 'JH87234', customer: 'Sarah Johnson', product: 'Classic Solitaire Ring', amount: 2499, status: 'Delivered', date: 'Feb 10, 2026' },
  { id: 'JH87233', customer: 'Michael Chen', product: 'Diamond Necklace', amount: 3799, status: 'In Transit', date: 'Feb 12, 2026' },
  { id: 'JH87232', customer: 'Emily Rodriguez', product: 'Gold Earrings', amount: 899, status: 'Processing', date: 'Feb 13, 2026' },
  { id: 'JH87231', customer: 'David Kim', product: 'Diamond Pendant', amount: 1599, status: 'Pending', date: 'Feb 13, 2026' },
];

const inventoryItems = [
  { id: 1, name: 'Classic Solitaire Diamond Ring', sku: 'DSR-001', stock: 12, status: 'In Stock', price: 2499 },
  { id: 2, name: 'Elegant Diamond Necklace', sku: 'DNK-002', stock: 5, status: 'Low Stock', price: 3799 },
  { id: 3, name: 'Gold Stud Earrings', sku: 'GSE-003', stock: 24, status: 'In Stock', price: 899 },
  { id: 4, name: 'Diamond Pendant', sku: 'DPN-004', stock: 0, status: 'Out of Stock', price: 1599 },
];

const customRequests = [
  { id: 1, customer: 'Jennifer Lee', type: 'Ring', budget: 5000, status: 'Pending Review', date: 'Feb 13, 2026' },
  { id: 2, customer: 'Robert Taylor', type: 'Necklace', budget: 8000, status: 'In Design', date: 'Feb 12, 2026' },
  { id: 3, customer: 'Maria Garcia', type: 'Bracelet', budget: 3500, status: 'Awaiting Approval', date: 'Feb 11, 2026' },
];

const customers = [
  { id: 1, name: 'Sarah Johnson', email: 'sarah.j@email.com', orders: 8, spent: 12450, tier: 'Gold', joined: 'Jan 2025' },
  { id: 2, name: 'Michael Chen', email: 'michael.c@email.com', orders: 3, spent: 5200, tier: 'Silver', joined: 'Mar 2025' },
  { id: 3, name: 'Emily Rodriguez', email: 'emily.r@email.com', orders: 12, spent: 18900, tier: 'Platinum', joined: 'Oct 2024' },
];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
      case 'In Stock':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
      case 'In Design':
      case 'Low Stock':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
      case 'Pending Review':
      case 'Awaiting Approval':
        return 'bg-yellow-100 text-yellow-800';
      case 'Pending':
      case 'Out of Stock':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      <div className="bg-gradient-to-r from-[#333333] to-[#444444] py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif italic text-white mb-2">Admin Dashboard</h1>
          <p className="text-white/80">The Jewel House Management Portal</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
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
                        w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-left text-sm
                        ${activeTab === tab.id
                          ? 'bg-[#D4AF37] text-white'
                          : 'hover:bg-gray-100 text-gray-700'
                        }
                      `}
                    >
                      <Icon size={18} />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 text-gray-700 text-left text-sm">
                  <Settings size={18} />
                  <span>Settings</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-4">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="text-green-600" size={24} />
                      </div>
                      <TrendingUp className="text-green-600" size={20} />
                    </div>
                    <p className="text-2xl text-[#333333] mb-1">$48,392</p>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-xs text-green-600 mt-2">+12% from last month</p>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="text-blue-600" size={24} />
                      </div>
                      <TrendingUp className="text-blue-600" size={20} />
                    </div>
                    <p className="text-2xl text-[#333333] mb-1">142</p>
                    <p className="text-sm text-gray-600">Total Orders</p>
                    <p className="text-xs text-blue-600 mt-2">+8% from last month</p>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Users className="text-purple-600" size={24} />
                      </div>
                      <TrendingUp className="text-purple-600" size={20} />
                    </div>
                    <p className="text-2xl text-[#333333] mb-1">1,248</p>
                    <p className="text-sm text-gray-600">Total Customers</p>
                    <p className="text-xs text-purple-600 mt-2">+24 new this week</p>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                        <Star className="text-yellow-600" size={24} />
                      </div>
                      <span className="text-yellow-600 text-sm">4.9/5</span>
                    </div>
                    <p className="text-2xl text-[#333333] mb-1">234</p>
                    <p className="text-sm text-gray-600">Customer Reviews</p>
                    <p className="text-xs text-gray-500 mt-2">Average rating</p>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg text-[#333333] mb-4">Recent Orders</h3>
                    <div className="space-y-3">
                      {recentOrders.slice(0, 5).map(order => (
                        <div key={order.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                          <div className="flex-1">
                            <p className="text-sm text-[#333333]">#{order.id}</p>
                            <p className="text-xs text-gray-500">{order.customer}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-[#D4AF37]">${order.amount.toLocaleString()}</p>
                            <span className={`text-xs px-2 py-1 rounded ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg text-[#333333] mb-4">Low Stock Alerts</h3>
                    <div className="space-y-3">
                      {inventoryItems.filter(item => item.status !== 'In Stock').map(item => (
                        <div key={item.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                          <div className="flex-1">
                            <p className="text-sm text-[#333333]">{item.name}</p>
                            <p className="text-xs text-gray-500">SKU: {item.sku}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-[#333333]">{item.stock} units</p>
                            <span className={`text-xs px-2 py-1 rounded ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sales Chart Placeholder */}
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <h3 className="text-lg text-[#333333] mb-4">Sales Overview</h3>
                  <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                    <p className="text-gray-400">Sales chart visualization would go here</p>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-[#333333]">Order Management</h2>
                  <div className="flex gap-2">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]">
                      <option>All Status</option>
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>In Transit</option>
                      <option>Delivered</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Search orders..."
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Order ID</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Customer</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Product</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Amount</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Date</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map(order => (
                        <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm text-[#333333]">#{order.id}</td>
                          <td className="py-4 px-4 text-sm text-[#333333]">{order.customer}</td>
                          <td className="py-4 px-4 text-sm text-gray-600">{order.product}</td>
                          <td className="py-4 px-4 text-sm text-[#D4AF37]">${order.amount.toLocaleString()}</td>
                          <td className="py-4 px-4">
                            <span className={`text-xs px-2 py-1 rounded ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-600">{order.date}</td>
                          <td className="py-4 px-4">
                            <button className="text-sm text-[#D4AF37] hover:underline">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Inventory Tab */}
            {activeTab === 'inventory' && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-[#333333]">Inventory Management</h2>
                  <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                    + Add New Product
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Product Name</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">SKU</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Stock</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Status</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Price</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventoryItems.map(item => (
                        <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm text-[#333333]">{item.name}</td>
                          <td className="py-4 px-4 text-sm text-gray-600">{item.sku}</td>
                          <td className="py-4 px-4 text-sm text-[#333333]">{item.stock}</td>
                          <td className="py-4 px-4">
                            <span className={`text-xs px-2 py-1 rounded ${getStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-[#D4AF37]">${item.price.toLocaleString()}</td>
                          <td className="py-4 px-4">
                            <button className="text-sm text-[#D4AF37] hover:underline mr-3">Edit</button>
                            <button className="text-sm text-red-600 hover:underline">Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Customers Tab */}
            {activeTab === 'customers' && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-[#333333]">Customer Management</h2>
                  <input
                    type="text"
                    placeholder="Search customers..."
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Customer</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Email</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Orders</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Total Spent</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Tier</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Joined</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customers.map(customer => (
                        <tr key={customer.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4 text-sm text-[#333333]">{customer.name}</td>
                          <td className="py-4 px-4 text-sm text-gray-600">{customer.email}</td>
                          <td className="py-4 px-4 text-sm text-[#333333]">{customer.orders}</td>
                          <td className="py-4 px-4 text-sm text-[#D4AF37]">${customer.spent.toLocaleString()}</td>
                          <td className="py-4 px-4">
                            <span className={`text-xs px-2 py-1 rounded ${
                              customer.tier === 'Platinum' ? 'bg-purple-100 text-purple-800' :
                              customer.tier === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {customer.tier}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-600">{customer.joined}</td>
                          <td className="py-4 px-4">
                            <button className="text-sm text-[#D4AF37] hover:underline">View</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Custom Requests Tab */}
            {activeTab === 'custom-requests' && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h2 className="text-2xl text-[#333333] mb-6">Custom Design Requests</h2>
                <div className="space-y-4">
                  {customRequests.map(request => (
                    <div key={request.id} className="border border-gray-200 rounded-lg p-6 hover:border-[#D4AF37] transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg text-[#333333] mb-1">{request.customer}</h3>
                          <p className="text-sm text-gray-600">{request.type} • ${request.budget.toLocaleString()} budget</p>
                        </div>
                        <span className={`text-xs px-3 py-1 rounded ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">Submitted on {request.date}</p>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C5A028] transition-all">
                          Review Request
                        </button>
                        <button className="px-4 py-2 border border-[#D4AF37] text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-all">
                          Contact Customer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Campaigns Tab */}
            {activeTab === 'campaigns' && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl text-[#333333]">Marketing Campaigns</h2>
                  <button className="bg-[#D4AF37] text-white px-4 py-2 rounded-lg hover:bg-[#C5A028] transition-all">
                    + Create Campaign
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg text-[#333333] mb-1">Valentine's Day Special</h3>
                        <p className="text-sm text-gray-600">15% off on select items</p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded bg-green-100 text-green-800">Active</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Reach</p>
                        <p className="text-lg text-[#333333]">12,450</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Conversions</p>
                        <p className="text-lg text-[#333333]">342</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Revenue</p>
                        <p className="text-lg text-[#D4AF37]">$24,380</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 border border-[#D4AF37] text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-all">
                        View Details
                      </button>
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-all">
                        Pause
                      </button>
                    </div>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg text-[#333333] mb-1">New Collection Launch</h3>
                        <p className="text-sm text-gray-600">Spring 2026 Collection</p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded bg-yellow-100 text-yellow-800">Scheduled</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-4">Starts on March 1, 2026</p>
                    <button className="px-4 py-2 border border-[#D4AF37] text-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-all">
                      Edit Campaign
                    </button>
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
