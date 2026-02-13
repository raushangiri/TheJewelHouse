import { Link } from 'react-router';
import { Shield, Truck, RefreshCw, Award, Star, ChevronRight, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

const categories = [
  {
    name: 'Solitaires',
    path: '/products/solitaires',
    image: 'https://images.unsplash.com/photo-1666210508877-10798b0622b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwc29saXRhaXJlJTIwcmluZ3xlbnwxfHx8fDE3NzA5NjUxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Rings',
    path: '/products/rings',
    image: 'https://images.unsplash.com/photo-1732721674983-7a621db80dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBnb2xkfGVufDF8fHx8MTc3MDk2NTE3NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Earrings',
    path: '/products/earrings',
    image: 'https://images.unsplash.com/photo-1767210338407-54b9264c326b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODkzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Necklaces',
    path: '/products/necklaces',
    image: 'https://images.unsplash.com/photo-1762505464426-7467c051ea76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc3MDk2NTE3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Bracelets',
    path: '/products/bracelets',
    image: 'https://images.unsplash.com/photo-1767921777873-81818b812a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc3MDkzMjEzNnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    name: 'Pendants',
    path: '/products/pendants',
    image: 'https://images.unsplash.com/photo-1583937443351-f2f669fbe2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcGVuZGFudCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA4NjU1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const trustBadges = [
  {
    icon: Shield,
    title: 'Certified Authenticity',
    description: 'GIA & IGI Certified Diamonds',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On Orders Over $500',
  },
  {
    icon: RefreshCw,
    title: 'Lifetime Exchange',
    description: '100% Buyback Guarantee',
  },
  {
    icon: Award,
    title: 'Lifetime Warranty',
    description: 'Comprehensive Coverage',
  },
];

const bestSellers = [
  {
    id: 1,
    name: 'Classic Solitaire Diamond Ring',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1666210508877-10798b0622b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwc29saXRhaXJlJTIwcmluZ3xlbnwxfHx8fDE3NzA5NjUxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviews: 234,
  },
  {
    id: 2,
    name: 'Elegant Diamond Necklace',
    price: 3799,
    image: 'https://images.unsplash.com/photo-1762505464426-7467c051ea76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc3MDk2NTE3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    reviews: 187,
  },
  {
    id: 3,
    name: 'Gold Stud Earrings',
    price: 899,
    image: 'https://images.unsplash.com/photo-1767210338407-54b9264c326b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODkzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviews: 342,
  },
  {
    id: 4,
    name: 'Diamond Pendant',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1583937443351-f2f669fbe2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcGVuZGFudCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA4NjU1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviews: 156,
  },
];

const diamondShapes = [
  'Round', 'Princess', 'Cushion', 'Emerald', 'Oval', 'Radiant', 'Pear', 'Heart'
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    rating: 5,
    text: 'Absolutely stunning quality! The diamond ring exceeded my expectations. The certification and customer service were impeccable.',
    location: 'New York, NY',
  },
  {
    name: 'Michael Chen',
    rating: 5,
    text: 'Best jewelry shopping experience. The custom design process was seamless and the final piece is breathtaking.',
    location: 'Los Angeles, CA',
  },
  {
    name: 'Emily Rodriguez',
    rating: 5,
    text: 'The lifetime warranty and exchange policy gave me complete confidence. Beautiful craftsmanship on my anniversary necklace.',
    location: 'Chicago, IL',
  },
];

export function HomePage() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1770371915388-d90e6b84335e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkaWFtb25kJTIwamV3ZWxyeSUyMGNsb3NldXB8ZW58MXx8fHwxNzcwOTQyMTI3fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Luxury jewelry"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl text-white mb-6 font-serif italic">
            Timeless Elegance
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Discover our collection of certified diamonds and handcrafted luxury jewelry
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products/solitaires"
              className="bg-[#D4AF37] text-white px-8 py-4 rounded-lg hover:bg-[#C5A028] transition-all transform hover:scale-105 shadow-lg"
            >
              Shop Collection
            </Link>
            <Link
              to="/custom-jewellery"
              className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-4 rounded-lg hover:bg-white/20 transition-all"
            >
              Design Your Own
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#D4AF37]/10 rounded-full mb-4">
                  <badge.icon className="text-[#D4AF37]" size={28} />
                </div>
                <h3 className="text-lg text-[#333333] mb-2">{badge.title}</h3>
                <p className="text-sm text-gray-600">{badge.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif italic text-[#333333] mb-4">Shop by Category</h2>
            <p className="text-gray-600">Explore our curated collections</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={category.path}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  to={category.path}
                  className="group block relative overflow-hidden rounded-lg aspect-square"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <span className="text-white tracking-wider">{category.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-serif italic text-[#333333] mb-2">Best Sellers</h2>
              <p className="text-gray-600">Our most loved pieces</p>
            </div>
            <Link
              to="/products/all"
              className="text-[#D4AF37] flex items-center gap-2 hover:gap-3 transition-all"
            >
              View All <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                onHoverStart={() => setHoveredProduct(product.id)}
                onHoverEnd={() => setHoveredProduct(null)}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <button className="absolute top-4 right-4 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <Heart size={18} />
                  </button>
                </Link>
                <div className="p-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'}
                      />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                  </div>
                  <h3 className="text-[#333333] mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-[#D4AF37] text-xl">${product.price.toLocaleString()}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Diamond Shapes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif italic text-[#333333] mb-4">Shop by Diamond Shape</h2>
            <p className="text-gray-600">Find your perfect cut</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {diamondShapes.map((shape, index) => (
              <motion.button
                key={shape}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="aspect-square border-2 border-[#D4AF37]/30 rounded-lg hover:border-[#D4AF37] hover:bg-[#D4AF37]/5 transition-all flex items-center justify-center text-center p-4"
              >
                <span className="text-sm text-[#333333]">{shape}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F5F5DC]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif italic text-[#333333] mb-4">Customer Stories</h2>
            <p className="text-gray-600">What our customers say about us</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-sm"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.text}</p>
                <div>
                  <p className="text-[#333333]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Jewellery CTA */}
      <section className="py-20 bg-gradient-to-r from-[#D4AF37] to-[#C5A028]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-serif italic text-white mb-6">
              Design Your Dream Jewellery
            </h2>
            <p className="text-white/90 text-lg mb-8">
              Work with our master craftsmen to create a unique piece that tells your story
            </p>
            <Link
              to="/custom-jewellery"
              className="inline-block bg-white text-[#D4AF37] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Start Creating
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-serif italic text-[#333333] mb-4">
              Join Our VIP List
            </h2>
            <p className="text-gray-600 mb-8">
              Get exclusive access to new collections, special offers, and insider tips
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="bg-[#D4AF37] text-white px-8 py-4 rounded-lg hover:bg-[#C5A028] transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
