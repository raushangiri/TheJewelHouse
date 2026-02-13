import { useState } from 'react';
import { Check, Upload, MessageCircle, Video, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  'Choose Type',
  'Select Diamond',
  'Choose Metal',
  'Set Budget',
  'Upload Inspiration',
  'Review & Submit'
];

const jewelryTypes = [
  { id: 'ring', name: 'Ring', image: 'https://images.unsplash.com/photo-1666210508877-10798b0622b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwc29saXRhaXJlJTIwcmluZ3xlbnwxfHx8fDE3NzA5NjUxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'necklace', name: 'Necklace', image: 'https://images.unsplash.com/photo-1762505464426-7467c051ea76?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwbmVja2xhY2UlMjBlbGVnYW50fGVufDF8fHx8MTc3MDk2NTE3M3ww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'earrings', name: 'Earrings', image: 'https://images.unsplash.com/photo-1767210338407-54b9264c326b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwZWFycmluZ3MlMjBsdXh1cnl8ZW58MXx8fHwxNzcwODkzODA2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'bracelet', name: 'Bracelet', image: 'https://images.unsplash.com/photo-1767921777873-81818b812a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkJTIwYnJhY2VsZXQlMjBqZXdlbHJ5fGVufDF8fHx8MTc3MDkzMjEzNnww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 'pendant', name: 'Pendant', image: 'https://images.unsplash.com/photo-1583937443351-f2f669fbe2cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWFtb25kJTIwcGVuZGFudCUyMGx1eHVyeXxlbnwxfHx8fDE3NzA4NjU1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

const diamondShapes = [
  'Round', 'Princess', 'Cushion', 'Emerald', 'Oval', 'Radiant', 'Pear', 'Heart', 'Asscher', 'Marquise'
];

const metals = [
  { id: 'yellow-gold', name: 'Yellow Gold', purity: ['14K', '18K', '24K'] },
  { id: 'white-gold', name: 'White Gold', purity: ['14K', '18K', '24K'] },
  { id: 'rose-gold', name: 'Rose Gold', purity: ['14K', '18K', '24K'] },
  { id: 'platinum', name: 'Platinum', purity: ['950'] },
];

export function CustomJewelleryPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedType, setSelectedType] = useState('');
  const [selectedDiamond, setSelectedDiamond] = useState('');
  const [selectedMetal, setSelectedMetal] = useState('');
  const [selectedPurity, setSelectedPurity] = useState('');
  const [budget, setBudget] = useState(5000);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const estimatedPrice = Math.round(budget * 0.9 + Math.random() * budget * 0.2);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFF0]">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif italic text-white mb-4">
              Create Your Dream Jewellery
            </h1>
            <p className="text-white/90 text-lg max-w-2xl mx-auto">
              Work with our master craftsmen to design a unique piece that tells your story
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-4xl mx-auto">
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
                  <span className={`text-xs text-center hidden md:block ${index <= currentStep ? 'text-[#D4AF37]' : 'text-gray-500'}`}>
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

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg p-8 shadow-sm">
                {/* Step 0: Choose Type */}
                {currentStep === 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl text-[#333333] mb-6">Choose Jewellery Type</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {jewelryTypes.map(type => (
                        <button
                          key={type.id}
                          onClick={() => setSelectedType(type.id)}
                          className={`
                            relative aspect-square rounded-lg overflow-hidden border-2 transition-all group
                            ${selectedType === type.id ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]' : 'border-gray-200 hover:border-[#D4AF37]'}
                          `}
                        >
                          <img src={type.image} alt={type.name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                            <span className="text-white">{type.name}</span>
                          </div>
                          {selectedType === type.id && (
                            <div className="absolute top-2 right-2 bg-[#D4AF37] text-white rounded-full p-1">
                              <Check size={16} />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 1: Select Diamond */}
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl text-[#333333] mb-6">Select Diamond Shape</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                      {diamondShapes.map(shape => (
                        <button
                          key={shape}
                          onClick={() => setSelectedDiamond(shape)}
                          className={`
                            aspect-square border-2 rounded-lg transition-all flex items-center justify-center
                            ${selectedDiamond === shape
                              ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                              : 'border-gray-300 hover:border-[#D4AF37]'
                            }
                          `}
                        >
                          <span className="text-center text-sm">{shape}</span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 space-y-4">
                      <div>
                        <label className="block text-sm mb-2 text-[#333333]">Diamond Clarity</label>
                        <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37]">
                          <option>VVS1 - Internally Flawless</option>
                          <option>VVS2 - Very Very Slightly Included</option>
                          <option>VS1 - Very Slightly Included</option>
                          <option>VS2 - Very Slightly Included</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm mb-2 text-[#333333]">Carat Weight</label>
                        <div className="grid grid-cols-4 gap-2">
                          {['0.5', '0.75', '1.0', '1.5', '2.0'].map(carat => (
                            <button
                              key={carat}
                              className="px-4 py-3 border border-gray-300 rounded-lg hover:border-[#D4AF37] transition-all"
                            >
                              {carat} ct
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Choose Metal */}
                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl text-[#333333] mb-6">Choose Metal & Purity</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        {metals.map(metal => (
                          <button
                            key={metal.id}
                            onClick={() => setSelectedMetal(metal.id)}
                            className={`
                              p-6 border-2 rounded-lg transition-all text-left
                              ${selectedMetal === metal.id
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10'
                                : 'border-gray-300 hover:border-[#D4AF37]'
                              }
                            `}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-lg text-[#333333]">{metal.name}</span>
                              {selectedMetal === metal.id && (
                                <Check size={20} className="text-[#D4AF37]" />
                              )}
                            </div>
                            <p className="text-sm text-gray-600">Available: {metal.purity.join(', ')}</p>
                          </button>
                        ))}
                      </div>

                      {selectedMetal && (
                        <div>
                          <label className="block text-sm mb-2 text-[#333333]">Select Purity</label>
                          <div className="flex gap-2">
                            {metals.find(m => m.id === selectedMetal)?.purity.map(purity => (
                              <button
                                key={purity}
                                onClick={() => setSelectedPurity(purity)}
                                className={`
                                  flex-1 px-4 py-3 border rounded-lg transition-all
                                  ${selectedPurity === purity
                                    ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                                    : 'border-gray-300 hover:border-[#D4AF37]'
                                  }
                                `}
                              >
                                {purity}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Set Budget */}
                {currentStep === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl text-[#333333] mb-6">Set Your Budget</h2>
                    <div className="space-y-6">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <label className="text-sm text-[#333333]">Budget Range</label>
                          <span className="text-2xl text-[#D4AF37]">${budget.toLocaleString()}</span>
                        </div>
                        <input
                          type="range"
                          min="1000"
                          max="50000"
                          step="500"
                          value={budget}
                          onChange={(e) => setBudget(Number(e.target.value))}
                          className="w-full accent-[#D4AF37]"
                        />
                        <div className="flex justify-between text-xs text-gray-500 mt-2">
                          <span>$1,000</span>
                          <span>$50,000</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        {[5000, 10000, 25000].map(amount => (
                          <button
                            key={amount}
                            onClick={() => setBudget(amount)}
                            className={`
                              p-4 border rounded-lg transition-all
                              ${budget === amount
                                ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                                : 'border-gray-300 hover:border-[#D4AF37]'
                              }
                            `}
                          >
                            ${amount.toLocaleString()}
                          </button>
                        ))}
                      </div>

                      <div className="bg-[#F5F5DC] p-6 rounded-lg">
                        <h3 className="text-lg text-[#333333] mb-2">What's Included</h3>
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-center gap-2">
                            <Check size={16} className="text-[#D4AF37]" />
                            Premium certified diamonds
                          </li>
                          <li className="flex items-center gap-2">
                            <Check size={16} className="text-[#D4AF37]" />
                            Expert craftsmanship
                          </li>
                          <li className="flex items-center gap-2">
                            <Check size={16} className="text-[#D4AF37]" />
                            GIA/IGI certification
                          </li>
                          <li className="flex items-center gap-2">
                            <Check size={16} className="text-[#D4AF37]" />
                            Luxury packaging
                          </li>
                          <li className="flex items-center gap-2">
                            <Check size={16} className="text-[#D4AF37]" />
                            Lifetime warranty
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Upload Inspiration */}
                {currentStep === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl text-[#333333] mb-6">Upload Inspiration</h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm mb-2 text-[#333333]">Upload Reference Image (Optional)</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#D4AF37] transition-all">
                          {uploadedImage ? (
                            <div className="relative">
                              <img src={uploadedImage} alt="Uploaded" className="max-h-64 mx-auto rounded" />
                              <button
                                onClick={() => setUploadedImage(null)}
                                className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full"
                              >
                                ×
                              </button>
                            </div>
                          ) : (
                            <label className="cursor-pointer">
                              <Upload size={48} className="mx-auto mb-4 text-gray-400" />
                              <p className="text-gray-600 mb-2">Drop your image here or click to browse</p>
                              <p className="text-sm text-gray-400">PNG, JPG up to 10MB</p>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                            </label>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm mb-2 text-[#333333]">Additional Notes & Preferences</label>
                        <textarea
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Tell us about your vision, special requirements, or any specific details you'd like to include..."
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] min-h-32"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Review & Submit */}
                {currentStep === 5 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <h2 className="text-2xl text-[#333333] mb-6">Review Your Design</h2>
                    <div className="space-y-6">
                      <div className="grid grid-cols-2 gap-4 p-6 bg-[#F5F5DC] rounded-lg">
                        <div>
                          <h4 className="text-sm text-gray-600 mb-1">Jewellery Type</h4>
                          <p className="text-[#333333] capitalize">{selectedType || 'Not selected'}</p>
                        </div>
                        <div>
                          <h4 className="text-sm text-gray-600 mb-1">Diamond Shape</h4>
                          <p className="text-[#333333]">{selectedDiamond || 'Not selected'}</p>
                        </div>
                        <div>
                          <h4 className="text-sm text-gray-600 mb-1">Metal</h4>
                          <p className="text-[#333333] capitalize">{selectedMetal?.replace('-', ' ') || 'Not selected'}</p>
                        </div>
                        <div>
                          <h4 className="text-sm text-gray-600 mb-1">Purity</h4>
                          <p className="text-[#333333]">{selectedPurity || 'Not selected'}</p>
                        </div>
                        <div>
                          <h4 className="text-sm text-gray-600 mb-1">Budget</h4>
                          <p className="text-[#333333]">${budget.toLocaleString()}</p>
                        </div>
                        <div>
                          <h4 className="text-sm text-gray-600 mb-1">Estimated Price</h4>
                          <p className="text-[#D4AF37] text-lg">${estimatedPrice.toLocaleString()}</p>
                        </div>
                      </div>

                      {uploadedImage && (
                        <div>
                          <h4 className="text-sm text-gray-600 mb-2">Reference Image</h4>
                          <img src={uploadedImage} alt="Reference" className="max-h-48 rounded" />
                        </div>
                      )}

                      {notes && (
                        <div>
                          <h4 className="text-sm text-gray-600 mb-2">Your Notes</h4>
                          <p className="text-[#333333] bg-white p-4 rounded-lg border border-gray-200">{notes}</p>
                        </div>
                      )}

                      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                        <h3 className="text-lg text-[#333333] mb-2">Next Steps</h3>
                        <ol className="space-y-2 text-sm text-gray-700">
                          <li>1. Our design team will review your request within 24 hours</li>
                          <li>2. You'll receive a detailed 3D preview and quote</li>
                          <li>3. Schedule a consultation call to finalize details</li>
                          <li>4. Approve the design and we'll begin crafting</li>
                          <li>5. Receive your custom piece in 4-6 weeks</li>
                        </ol>
                      </div>

                      <button className="w-full bg-[#D4AF37] text-white py-4 rounded-lg hover:bg-[#C5A028] transition-all text-lg">
                        Submit Design Request
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-8 border-t border-gray-200">
                  <button
                    onClick={handleBack}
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
                  {currentStep < steps.length - 1 && (
                    <button
                      onClick={handleNext}
                      className="px-6 py-3 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C5A028] transition-all flex items-center gap-2"
                    >
                      Next <ChevronRight size={20} />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
                <h3 className="text-xl text-[#333333] mb-4">Need Help?</h3>
                <p className="text-sm text-gray-600 mb-6">
                  Our jewelry experts are here to guide you through the design process
                </p>

                <div className="space-y-3">
                  <button className="w-full flex items-center gap-3 p-4 border border-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-all">
                    <MessageCircle className="text-[#D4AF37]" size={20} />
                    <div className="text-left">
                      <div className="text-sm text-[#333333]">Live Chat</div>
                      <div className="text-xs text-gray-500">Available 9AM-6PM EST</div>
                    </div>
                  </button>

                  <button className="w-full flex items-center gap-3 p-4 border border-[#D4AF37] rounded-lg hover:bg-[#D4AF37]/10 transition-all">
                    <Video className="text-[#D4AF37]" size={20} />
                    <div className="text-left">
                      <div className="text-sm text-[#333333]">Video Call</div>
                      <div className="text-xs text-gray-500">Schedule consultation</div>
                    </div>
                  </button>
                </div>

                <div className="mt-6 p-4 bg-[#F5F5DC] rounded-lg">
                  <h4 className="text-sm text-[#333333] mb-2">Estimated Price</h4>
                  <p className="text-3xl text-[#D4AF37]">${estimatedPrice.toLocaleString()}</p>
                  <p className="text-xs text-gray-600 mt-2">Final price will be confirmed after consultation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
