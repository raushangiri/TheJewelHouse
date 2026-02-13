import { Link } from 'react-router';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#333333] text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg mb-4 text-[#D4AF37] font-serif">THE JEWEL HOUSE</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Premium certified diamonds and handcrafted jewelry. Experience luxury with lifetime warranty, exchange, and buyback guarantee.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-4 text-[#D4AF37]">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products/solitaires" className="hover:text-[#D4AF37] transition-colors">Solitaires</Link></li>
              <li><Link to="/products/rings" className="hover:text-[#D4AF37] transition-colors">Rings</Link></li>
              <li><Link to="/products/earrings" className="hover:text-[#D4AF37] transition-colors">Earrings</Link></li>
              <li><Link to="/products/necklaces" className="hover:text-[#D4AF37] transition-colors">Necklaces</Link></li>
              <li><Link to="/custom-jewellery" className="hover:text-[#D4AF37] transition-colors">Custom Jewellery</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg mb-4 text-[#D4AF37]">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/account" className="hover:text-[#D4AF37] transition-colors">My Account</Link></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Return Policy</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Lifetime Warranty</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Certification</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg mb-4 text-[#D4AF37]">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <span>info@thejewelhouse.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>123 Diamond Street, New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2026 The Jewel House. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[#D4AF37] transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
