import { useParams } from 'react-router';
import { useState } from 'react';
import { SlidersHorizontal, X, ChevronDown, Grid3x3, List, Heart } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

// Mock products data
const allProducts = [
  {
    id: 1,
    name: 'Classic Solitaire Diamond Ring',
    price: 2499,
    metal: 'Gold',
    karat: '18K',
    clarity: 'VVS1',
    carat: 1.0,
    shape: 'Round',
    category: 'solitaires',
    image: 'https://images.unsplash.com/photo-1666210508877-10798b0622b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwc29saXRhaXJlJTIwcmluZ3xlbnwxfHx8fDE3NzA5NjUxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    readyToShip: true,
  },
  {
    id: 2,
    name: 'Elegant Diamond Necklace',
    price: 3799,
    metal: 'Gold',
    karat: '18K',
    clarity: 'VS1',
    carat: 2.5,
    shape: 'Princess',
    category: 'necklaces',
    image: 'https://images.unsplash.com/photo-1762505464426-7467c051ea76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc3MDk2NTE3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    readyToShip: false,
  },
  {
    id: 3,
    name: 'Gold Stud Earrings',
    price: 899,
    metal: 'Gold',
    karat: '14K',
    clarity: 'VS2',
    carat: 0.5,
    shape: 'Round',
    category: 'earrings',
    image: 'https://images.unsplash.com/photo-1767210338407-54b9264c326b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODkzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    readyToShip: true,
  },
  {
    id: 4,
    name: 'Diamond Pendant',
    price: 1599,
    metal: 'Platinum',
    karat: '950',
    clarity: 'VVS2',
    carat: 0.75,
    shape: 'Cushion',
    category: 'pendants',
    image: 'https://images.unsplash.com/photo-1583937443351-f2f669fbe2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcGVuZGFudCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA4NjU1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    readyToShip: true,
  },
  {
    id: 5,
    name: 'Wedding Ring Set',
    price: 3299,
    metal: 'Gold',
    karat: '18K',
    clarity: 'VS1',
    carat: 1.5,
    shape: 'Round',
    category: 'rings',
    image: 'https://images.unsplash.com/photo-1732721674983-7a621db80dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwcmluZ3MlMjBnb2xkfGVufDF8fHx8MTc3MDk2NTE3NHww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    readyToShip: false,
  },
  {
    id: 6,
    name: 'Gold Bracelet',
    price: 2199,
    metal: 'Gold',
    karat: '18K',
    clarity: 'VS2',
    carat: 1.2,
    shape: 'Emerald',
    category: 'bracelets',
    image: 'https://images.unsplash.com/photo-1767921777873-81818b812a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc3MDkzMjEzNnww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    readyToShip: true,
  },
];

export function ProductListingPage() {
  const { category } = useParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popularity');
  
  // Filter states
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedMetals, setSelectedMetals] = useState<string[]>([]);
  const [selectedClarities, setSelectedClarities] = useState<string[]>([]);
  const [selectedShapes, setSelectedShapes] = useState<string[]>([]);
  const [readyToShipOnly, setReadyToShipOnly] = useState(false);

  // Filter products
  const filteredProducts = allProducts.filter(product => {
    if (category !== 'all' && product.category !== category) return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    if (selectedMetals.length > 0 && !selectedMetals.includes(product.metal)) return false;
    if (selectedClarities.length > 0 && !selectedClarities.includes(product.clarity)) return false;
    if (selectedShapes.length > 0 && !selectedShapes.includes(product.shape)) return false;
    if (readyToShipOnly && !product.readyToShip) return false;
    return true;
  });

  const categoryTitle = category 
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'All Products';

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      {/* Header */}
      <div className="bg-white py-12 border-b border-[#D4AF37]/20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-serif italic text-[#333333] mb-2">{categoryTitle}</h1>
          <p className="text-gray-600">{filteredProducts.length} products</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className={`
            fixed lg:static inset-0 z-50 bg-white lg:bg-transparent
            w-full lg:w-80 flex-shrink-0 p-6 lg:p-0
            overflow-y-auto
            transition-transform duration-300
            ${showFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          `}>
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="text-xl">Filters</h2>
              <button onClick={() => setShowFilters(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Price Range */}
              <div className="pb-6 border-b border-gray-200">
                <h3 className="text-lg text-[#333333] mb-4 flex items-center justify-between">
                  Price Range
                  <ChevronDown size={20} />
                </h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full accent-[#D4AF37]"
                  />
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      placeholder="Min"
                    />
                    <span>-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full px-3 py-2 border border-gray-300 rounded"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              {/* Metal Type */}
              <div className="pb-6 border-b border-gray-200">
                <h3 className="text-lg text-[#333333] mb-4">Metal Type</h3>
                <div className="space-y-2">
                  {['Gold', 'Platinum', 'Silver', 'Rose Gold'].map(metal => (
                    <label key={metal} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedMetals.includes(metal)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedMetals([...selectedMetals, metal]);
                          } else {
                            setSelectedMetals(selectedMetals.filter(m => m !== metal));
                          }
                        }}
                        className="accent-[#D4AF37]"
                      />
                      <span>{metal}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Diamond Clarity */}
              <div className="pb-6 border-b border-gray-200">
                <h3 className="text-lg text-[#333333] mb-4">Diamond Clarity</h3>
                <div className="space-y-2">
                  {['VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'].map(clarity => (
                    <label key={clarity} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedClarities.includes(clarity)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedClarities([...selectedClarities, clarity]);
                          } else {
                            setSelectedClarities(selectedClarities.filter(c => c !== clarity));
                          }
                        }}
                        className="accent-[#D4AF37]"
                      />
                      <span>{clarity}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Shape */}
              <div className="pb-6 border-b border-gray-200">
                <h3 className="text-lg text-[#333333] mb-4">Shape</h3>
                <div className="grid grid-cols-2 gap-2">
                  {['Round', 'Princess', 'Cushion', 'Emerald', 'Oval', 'Pear'].map(shape => (
                    <button
                      key={shape}
                      onClick={() => {
                        if (selectedShapes.includes(shape)) {
                          setSelectedShapes(selectedShapes.filter(s => s !== shape));
                        } else {
                          setSelectedShapes([...selectedShapes, shape]);
                        }
                      }}
                      className={`
                        px-3 py-2 border rounded transition-all text-sm
                        ${selectedShapes.includes(shape)
                          ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                          : 'border-gray-300 hover:border-[#D4AF37]'
                        }
                      `}
                    >
                      {shape}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ready to Ship */}
              <div className="pb-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={readyToShipOnly}
                    onChange={(e) => setReadyToShipOnly(e.target.checked)}
                    className="accent-[#D4AF37]"
                  />
                  <span>Ready to Ship Only</span>
                </label>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setPriceRange([0, 10000]);
                  setSelectedMetals([]);
                  setSelectedClarities([]);
                  setSelectedShapes([]);
                  setReadyToShipOnly(false);
                }}
                className="w-full py-2 border border-[#D4AF37] text-[#D4AF37] rounded hover:bg-[#D4AF37] hover:text-white transition-all"
              >
                Clear All Filters
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <button
                onClick={() => setShowFilters(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#D4AF37] rounded text-[#D4AF37]"
              >
                <SlidersHorizontal size={20} />
                Filters
              </button>

              <div className="flex items-center gap-4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="popularity">Sort by Popularity</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                  <option value="rating">Highest Rated</option>
                </select>

                <div className="flex border border-gray-300 rounded overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-[#D4AF37] text-white' : 'hover:bg-gray-100'}`}
                  >
                    <Grid3x3 size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-[#D4AF37] text-white' : 'hover:bg-gray-100'}`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className={`
              grid gap-6
              ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}
            `}>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`
                    group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all
                    ${viewMode === 'list' ? 'flex' : ''}
                  `}
                >
                  <Link
                    to={`/product/${product.id}`}
                    className={`
                      block relative overflow-hidden
                      ${viewMode === 'list' ? 'w-64' : 'aspect-square'}
                    `}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {product.readyToShip && (
                      <span className="absolute top-4 left-4 bg-[#D4AF37] text-white px-3 py-1 text-xs rounded-full">
                        Ready to Ship
                      </span>
                    )}
                    <button className="absolute top-4 right-4 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart size={18} />
                    </button>
                  </Link>
                  
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1 flex flex-col justify-between' : ''}`}>
                    <div>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-[#333333] mb-2 hover:text-[#D4AF37] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex flex-wrap gap-2 text-xs text-gray-500 mb-2">
                        <span>{product.metal} {product.karat}</span>
                        <span>•</span>
                        <span>{product.carat} ct</span>
                        <span>•</span>
                        <span>{product.clarity}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <p className="text-[#D4AF37] text-xl">${product.price.toLocaleString()}</p>
                      <Link
                        to={`/product/${product.id}`}
                        className="px-4 py-2 bg-[#D4AF37] text-white rounded hover:bg-[#C5A028] transition-all text-sm"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">No products found matching your filters.</p>
                <button
                  onClick={() => {
                    setPriceRange([0, 10000]);
                    setSelectedMetals([]);
                    setSelectedClarities([]);
                    setSelectedShapes([]);
                    setReadyToShipOnly(false);
                  }}
                  className="mt-4 px-6 py-2 bg-[#D4AF37] text-white rounded hover:bg-[#C5A028] transition-all"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay for mobile filters */}
      {showFilters && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}
