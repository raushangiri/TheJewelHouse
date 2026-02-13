import { useParams, Link } from 'react-router';
import { useState } from 'react';
import { Star, Heart, Share2, Truck, RefreshCw, Shield, ChevronLeft, ChevronRight, ZoomIn, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';

const productImages = [
  'https://images.unsplash.com/photo-1666210508877-10798b0622b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwc29saXRhaXJlJTIwcmluZ3xlbnwxfHx8fDE3NzA5NjUxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1732721674983-7a621db80dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBnb2xkfGVufDF8fHx8MTc3MDk2NTE3NHww&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1770371915388-d90e6b84335e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBkaWFtb25kJTIwamV3ZWxyeSUyMGNsb3NldXB8ZW58MXx8fHwxNzcwOTQyMTI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1619605401830-5430fea8d41b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwY3JhZnRzbWFuc2hpcCUyMGhhbmRzfGVufDF8fHx8MTc3MDk2NTE3NXww&ixlib=rb-4.1.0&q=80&w=1080',
];

const reviews = [
  {
    id: 1,
    author: 'Emily Johnson',
    rating: 5,
    date: 'January 15, 2026',
    title: 'Absolutely Stunning!',
    comment: 'The quality exceeded my expectations. The diamond sparkles beautifully and the craftsmanship is impeccable. Came with full certification and beautiful packaging.',
    verified: true,
    helpful: 24,
  },
  {
    id: 2,
    author: 'Michael Rodriguez',
    rating: 5,
    date: 'December 28, 2025',
    title: 'Perfect Engagement Ring',
    comment: 'Proposed with this ring and she said yes! The customer service was exceptional and the ring arrived exactly as shown. Highly recommend!',
    verified: true,
    helpful: 18,
  },
  {
    id: 3,
    author: 'Sarah Chen',
    rating: 4,
    date: 'December 10, 2025',
    title: 'Beautiful Design',
    comment: 'Love the design and quality. Delivery took a bit longer than expected but worth the wait. The diamond certification is authentic.',
    verified: true,
    helpful: 12,
  },
];

const relatedProducts = [
  {
    id: 5,
    name: 'Matching Wedding Band',
    price: 899,
    image: 'https://images.unsplash.com/photo-1732721674983-7a621db80dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBnb2xkfGVufDF8fHx8MTc3MDk2NTE3NHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 6,
    name: 'Diamond Studs',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1767210338407-54b9264c326b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODkzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 7,
    name: 'Pendant Necklace',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1583937443351-f2f669fbe2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcGVuZGFudCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA4NjU1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState('Yellow Gold');
  const [selectedKarat, setSelectedKarat] = useState('18K');
  const [selectedClarity, setSelectedClarity] = useState('VVS1');
  const [selectedCarat, setSelectedCarat] = useState('1.0');
  const [selectedSize, setSelectedSize] = useState('6');
  const [quantity, setQuantity] = useState(1);
  const [showZoom, setShowZoom] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const basePrice = 2499;
  const karatMultiplier = selectedKarat === '18K' ? 1 : selectedKarat === '14K' ? 0.85 : 1.2;
  const caratMultiplier = parseFloat(selectedCarat);
  const finalPrice = Math.round(basePrice * karatMultiplier * caratMultiplier);

  const handleAddToCart = () => {
    addToCart({
      id: id || '1',
      name: 'Classic Solitaire Diamond Ring',
      price: finalPrice,
      image: productImages[0],
      quantity,
      metalType: selectedMetal,
      karat: selectedKarat,
      size: selectedSize,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 7);

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-600">
          <Link to="/" className="hover:text-[#D4AF37]">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products/rings" className="hover:text-[#D4AF37]">Rings</Link>
          <span className="mx-2">/</span>
          <span className="text-[#333333]">Classic Solitaire Diamond Ring</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative bg-white rounded-lg overflow-hidden aspect-square mb-4 group"
            >
              <img
                src={productImages[selectedImage]}
                alt="Product"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setShowZoom(true)}
                className="absolute top-4 right-4 p-3 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn size={20} />
              </button>
              
              {/* Navigation Arrows */}
              <button
                onClick={() => setSelectedImage((selectedImage - 1 + productImages.length) % productImages.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => setSelectedImage((selectedImage + 1) % productImages.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ChevronRight size={24} />
              </button>

              {/* 360° Badge */}
              <div className="absolute bottom-4 left-4 bg-[#D4AF37] text-white px-4 py-2 rounded-full text-sm">
                360° View Available
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`
                    aspect-square rounded-lg overflow-hidden border-2 transition-all
                    ${selectedImage === index ? 'border-[#D4AF37]' : 'border-transparent hover:border-gray-300'}
                  `}
                >
                  <img src={image} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl text-[#333333] mb-2">Classic Solitaire Diamond Ring</h1>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">4.9 (234 reviews)</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 border border-gray-300 rounded-lg hover:border-[#D4AF37] transition-colors">
                  <Heart size={20} />
                </button>
                <button className="p-2 border border-gray-300 rounded-lg hover:border-[#D4AF37] transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <div className="text-4xl text-[#D4AF37] mb-2">${finalPrice.toLocaleString()}</div>
            <p className="text-sm text-gray-600 mb-6">or 12 monthly payments of ${Math.round(finalPrice / 12)}</p>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-[#F5F5DC] rounded-lg">
              <div className="flex items-center gap-2">
                <Shield size={20} className="text-[#D4AF37]" />
                <span className="text-xs">Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={20} className="text-[#D4AF37]" />
                <span className="text-xs">Free Ship</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw size={20} className="text-[#D4AF37]" />
                <span className="text-xs">Lifetime Exchange</span>
              </div>
            </div>

            {/* Variants */}
            <div className="space-y-6 mb-8">
              {/* Metal Type */}
              <div>
                <label className="block text-sm mb-2 text-[#333333]">Metal Color</label>
                <div className="flex gap-2">
                  {['Yellow Gold', 'White Gold', 'Rose Gold'].map(metal => (
                    <button
                      key={metal}
                      onClick={() => setSelectedMetal(metal)}
                      className={`
                        flex-1 px-4 py-3 border rounded-lg transition-all
                        ${selectedMetal === metal
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      {metal}
                    </button>
                  ))}
                </div>
              </div>

              {/* Karat */}
              <div>
                <label className="block text-sm mb-2 text-[#333333]">Gold Purity</label>
                <div className="flex gap-2">
                  {['14K', '18K', '24K'].map(karat => (
                    <button
                      key={karat}
                      onClick={() => setSelectedKarat(karat)}
                      className={`
                        flex-1 px-4 py-3 border rounded-lg transition-all
                        ${selectedKarat === karat
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      {karat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Diamond Clarity */}
              <div>
                <label className="block text-sm mb-2 text-[#333333]">Diamond Clarity</label>
                <select
                  value={selectedClarity}
                  onChange={(e) => setSelectedClarity(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="VVS1">VVS1 - Internally Flawless</option>
                  <option value="VVS2">VVS2 - Very Very Slightly Included</option>
                  <option value="VS1">VS1 - Very Slightly Included</option>
                  <option value="VS2">VS2 - Very Slightly Included</option>
                </select>
              </div>

              {/* Carat Weight */}
              <div>
                <label className="block text-sm mb-2 text-[#333333]">Carat Weight</label>
                <div className="grid grid-cols-4 gap-2">
                  {['0.5', '0.75', '1.0', '1.5'].map(carat => (
                    <button
                      key={carat}
                      onClick={() => setSelectedCarat(carat)}
                      className={`
                        px-4 py-3 border rounded-lg transition-all
                        ${selectedCarat === carat
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      {carat} ct
                    </button>
                  ))}
                </div>
              </div>

              {/* Ring Size */}
              <div>
                <label className="block text-sm mb-2 text-[#333333]">Ring Size</label>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                >
                  {[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10].map(size => (
                    <option key={size} value={size}>Size {size}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-sm text-green-800">
                <strong>Estimated Delivery:</strong> {deliveryDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-6 py-3 border-x border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-[#D4AF37] text-white py-3 rounded-lg hover:bg-[#C5A028] transition-all relative overflow-hidden"
                >
                  {addedToCart ? (
                    <span className="flex items-center justify-center gap-2">
                      <Check size={20} /> Added to Cart
                    </span>
                  ) : (
                    'Add to Cart'
                  )}
                </button>
              </div>
              <Link
                to="/checkout"
                className="block w-full bg-[#333333] text-white py-3 rounded-lg hover:bg-[#444444] transition-all text-center"
              >
                Buy Now
              </Link>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-lg p-8 mb-16">
          <div className="border-b border-gray-200 mb-6">
            <div className="flex gap-8">
              <button className="pb-4 border-b-2 border-[#D4AF37] text-[#D4AF37]">
                Description
              </button>
              <button className="pb-4 text-gray-600 hover:text-[#D4AF37]">
                Certification
              </button>
              <button className="pb-4 text-gray-600 hover:text-[#D4AF37]">
                Care Instructions
              </button>
            </div>
          </div>

          <div className="prose max-w-none">
            <h3 className="text-xl text-[#333333] mb-4">Product Story & Craftsmanship</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Experience timeless elegance with our Classic Solitaire Diamond Ring. Handcrafted by master artisans, 
              this exquisite piece features a brilliant cut diamond set in your choice of premium gold. Each diamond 
              is carefully selected for its exceptional clarity, color, and cut to ensure maximum brilliance.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our commitment to quality means every piece comes with complete GIA or IGI certification, lifetime 
              warranty, and our exclusive exchange and buyback guarantee. This ring is perfect for engagements, 
              anniversaries, or as a treasured addition to your jewelry collection.
            </p>

            <div className="grid grid-cols-2 gap-4 bg-[#F5F5DC] p-6 rounded-lg">
              <div>
                <h4 className="text-sm text-gray-600 mb-1">Material</h4>
                <p className="text-[#333333]">Solid Gold (14K/18K/24K)</p>
              </div>
              <div>
                <h4 className="text-sm text-gray-600 mb-1">Diamond Origin</h4>
                <p className="text-[#333333]">Conflict-Free Certified</p>
              </div>
              <div>
                <h4 className="text-sm text-gray-600 mb-1">Certification</h4>
                <p className="text-[#333333]">GIA & IGI Certified</p>
              </div>
              <div>
                <h4 className="text-sm text-gray-600 mb-1">Warranty</h4>
                <p className="text-[#333333]">Lifetime Coverage</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-lg p-8 mb-16">
          <h3 className="text-2xl text-[#333333] mb-6">Customer Reviews</h3>
          
          <div className="flex items-center gap-8 mb-8 pb-8 border-b border-gray-200">
            <div className="text-center">
              <div className="text-5xl text-[#D4AF37] mb-2">4.9</div>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-sm text-gray-600">234 reviews</p>
            </div>
            
            <div className="flex-1 space-y-2">
              {[5, 4, 3, 2, 1].map(rating => (
                <div key={rating} className="flex items-center gap-4">
                  <span className="text-sm w-12">{rating} star</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#D4AF37] h-full"
                      style={{ width: rating === 5 ? '85%' : rating === 4 ? '12%' : '3%' }}
                    />
                  </div>
                  <span className="text-sm w-12 text-right text-gray-600">
                    {rating === 5 ? '199' : rating === 4 ? '28' : '7'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {reviews.map(review => (
              <div key={review.id} className="pb-6 border-b border-gray-200 last:border-0">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[#333333]">{review.author}</span>
                      {review.verified && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          Verified Purchase
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} size={14} className="fill-[#D4AF37] text-[#D4AF37]" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                  </div>
                </div>
                <h4 className="text-[#333333] mb-2">{review.title}</h4>
                <p className="text-gray-700 leading-relaxed mb-3">{review.comment}</p>
                <button className="text-sm text-gray-600 hover:text-[#D4AF37]">
                  Helpful ({review.helpful})
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h3 className="text-2xl text-[#333333] mb-6">Frequently Bought Together</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(product => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-[#333333] mb-2">{product.name}</h4>
                  <p className="text-[#D4AF37] text-xl">${product.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
