import { Link, useNavigate } from 'react-router';
import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const categories = [
  { name: 'Solitaires', path: '/products/solitaires' },
  { name: 'Rings', path: '/products/rings' },
  { name: 'Earrings', path: '/products/earrings' },
  { name: 'Bracelets & Bangles', path: '/products/bracelets' },
  { name: 'Pendants', path: '/products/pendants' },
  { name: 'Necklaces', path: '/products/necklaces' },
  { name: 'Custom Jewellery', path: '/custom-jewellery' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products/all?search=${searchQuery}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFF0] border-b border-[#D4AF37]/20">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-[#333333] py-2 px-4 text-center text-sm">
        <span className="font-medium">Free Shipping on Orders Over $500 | Lifetime Exchange & Buyback</span>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <div className="text-2xl tracking-wider">
              <span className="text-[#333333]">THE </span>
              <span className="text-[#D4AF37] font-serif italic">JEWEL</span>
              <span className="text-[#333333]"> HOUSE</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {categories.map((category) => (
              <Link
                key={category.path}
                to={category.path}
                className="text-[#333333] hover:text-[#D4AF37] transition-colors text-sm tracking-wide"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              className="p-2 hover:text-[#D4AF37] transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={20} />
            </button>
            <Link to="/account" className="p-2 hover:text-[#D4AF37] transition-colors">
              <User size={20} />
            </Link>
            <button className="p-2 hover:text-[#D4AF37] transition-colors">
              <Heart size={20} />
            </button>
            <Link to="/cart" className="p-2 hover:text-[#D4AF37] transition-colors relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="mt-4 animate-in slide-in-from-top-2">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search for diamonds, rings, necklaces..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pr-12 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37] bg-white"
                autoFocus
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D4AF37]"
              >
                <Search size={20} />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#D4AF37]/20 py-4 px-4 bg-white animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-4">
            {categories.map((category) => (
              <Link
                key={category.path}
                to={category.path}
                className="text-[#333333] hover:text-[#D4AF37] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
