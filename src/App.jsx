import React, { useState, useEffect } from 'react'
import { ShoppingCart, User, Search, Menu, X, Star, ChevronRight, Heart, Hammer, Wrench, Shield, Ruler, Zap } from 'lucide-react'

// Mock Data for Hardware Products
const products = [
  {
    id: 1,
    name: "Pro Impact Drill 500W",
    category: "Power Tools",
    price: 2499,
    originalPrice: 4500,
    rating: 4.8,
    reviews: 845,
    tag: "Bestseller",
    color: "bg-orange-500",
    image: "https://weekly-beige-msowjtd0gw-gb2mqiupdn.edgeone.dev/WhatsApp%20Image%202025-11-24%20at%2011.28.22%20PM.jpeg"
  },
  {
    id: 2,
    name: "Titanium Claw Hammer",
    category: "Hand Tools",
    price: 899,
    originalPrice: 1599,
    rating: 4.9,
    reviews: 1200,
    tag: "Heavy Duty",
    color: "bg-gray-700",
    image: "https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: 3,
    name: "Laser Distance Meter",
    category: "Measurement",
    price: 3499,
    originalPrice: 6999,
    rating: 4.7,
    reviews: 450,
    tag: "Precision",
    color: "bg-red-600",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a78e?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: 4,
    name: "Angle Grinder 900",
    category: "Power Tools",
    price: 1999,
    originalPrice: 3999,
    rating: 4.6,
    reviews: 620,
    tag: "Sale",
    color: "bg-blue-600",
    image: "https://images.unsplash.com/photo-1540560416513-0e86b97f0ebf?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: 5,
    name: "Safety Helmet Pro",
    category: "Safety Gear",
    price: 499,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 210,
    tag: "Essential",
    color: "bg-yellow-500",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: 6,
    name: "Mechanic Wrench Set",
    category: "Hand Tools",
    price: 1599,
    originalPrice: 2999,
    rating: 4.5,
    reviews: 1500,
    tag: "Classic",
    color: "bg-gray-500",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: 7,
    name: "Cordless Screwdriver",
    category: "Power Tools",
    price: 1299,
    originalPrice: 2500,
    rating: 4.9,
    reviews: 980,
    tag: "Portable",
    color: "bg-green-500",
    image: "https://images.unsplash.com/photo-1622045572620-d32049e25d2b?auto=format&fit=crop&q=80&w=400&h=400"
  },
  {
    id: 8,
    name: "Heavy Duty Tool Box",
    category: "Storage",
    price: 2999,
    originalPrice: 5999,
    rating: 4.7,
    reviews: 330,
    tag: "Premium",
    color: "bg-black",
    image: "https://images.unsplash.com/photo-1522050212171-61b01dd24579?auto=format&fit=crop&q=80&w=400&h=400"
  }
]

const categories = [
  { name: "Power Tools", icon: <Zap size={24} /> },
  { name: "Hand Tools", icon: <Hammer size={24} /> },
  { name: "Safety Gear", icon: <Shield size={24} /> },
  { name: "Measurement", icon: <Ruler size={24} /> },
  { name: "Construction", icon: <span style={{fontSize:24}}>👷</span> },
]

const Navbar = ({ cartCount, isScrolled, toggleMenu, isMenuOpen }) => (
  <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-zinc-900 shadow-lg py-3' : 'bg-transparent py-4'}`}>
    <div className="container mx-auto px-4 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <button onClick={toggleMenu} className="lg:hidden text-white">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <a href="#" className="text-2xl font-black tracking-tighter text-white flex items-center italic">
          HARDOFIT<span className="text-orange-500"></span>
        </a>
      </div>

      <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-200">
        <a href="#" className="hover:text-orange-500 transition-colors">Tools</a>
        <a href="#" className="hover:text-orange-500 transition-colors">Industrial</a>
        <a href="#" className="hover:text-orange-500 transition-colors">Safety</a>
        <a href="#" className="hover:text-orange-500 transition-colors">Support</a>
      </div>

      <div className="flex items-center gap-5 text-white">
        <div className="relative hidden sm:block">
          <input 
            type="text" 
            placeholder="Search tools..." 
            className="bg-zinc-800 rounded-sm py-2 px-4 pl-10 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 w-48 lg:w-64 border border-zinc-700"
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
        </div>
        <button className="hover:text-orange-500 transition-colors"><User size={22} /></button>
        <button className="relative hover:text-orange-500 transition-colors">
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>

    {/* Mobile Menu */}
    {isMenuOpen && (
      <div className="lg:hidden absolute top-full left-0 w-full bg-zinc-900 border-t border-zinc-800 p-4 flex flex-col gap-4 text-white shadow-xl">
        <a href="#" className="py-2 border-b border-zinc-800">Tools</a>
        <a href="#" className="py-2 border-b border-zinc-800">Industrial</a>
        <a href="#" className="py-2 border-b border-zinc-800">Safety</a>
        <a href="#" className="py-2">Support</a>
      </div>
    )}
  </nav>
)

const Hero = () => (
  <div className="relative h-[500px] md:h-[600px] w-full bg-zinc-900 overflow-hidden flex items-center justify-center">
    {/* Abstract Background */}
    <div className="absolute inset-0 bg-gradient-to-r from-black via-zinc-900 to-black z-10 opacity-90"></div>
    <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1600" alt="Hero bg" className="w-full h-full object-cover opacity-60" />
    </div>
    
    <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
      <h2 className="text-orange-500 font-bold tracking-widest text-lg md:text-xl mb-4 uppercase animate-pulse">FIT for the Future</h2>
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight uppercase font-serif">
        Master Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">CRAFT</span>
      </h1>
      <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">Premium hardware and industrial tools designed for professionals who demand excellence.</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-gray-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-sm transition-all transform hover:scale-105 shadow-lg shadow-orange-600/30">
          Shop Tools
        </button>
        <button className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-3 px-8 rounded-sm transition-all">
          View Catalog
        </button>
      </div>
    </div>
  </div>
)

const CategorySlider = () => (
  <div className="py-12 bg-zinc-900 text-white border-b border-zinc-800">
    <div className="container mx-auto px-4">
      <h3 className="text-2xl font-bold mb-8 uppercase tracking-wide">Browse Categories</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((cat, idx) => (
          <div key={idx} className="group cursor-pointer flex flex-col items-center">
            <div className="w-24 h-24 rounded-lg bg-zinc-800 flex items-center justify-center mb-3 group-hover:bg-orange-600 transition-colors border border-zinc-700 group-hover:border-orange-600 shadow-lg">
               <span className="text-gray-300 group-hover:text-white transition-colors">{cat.icon}</span>
            </div>
            <span className="font-bold text-sm group-hover:text-orange-500 transition-colors uppercase">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
)

const ProductCard = ({ product, addToCart }) => (
  <div className="bg-zinc-900 rounded-sm overflow-hidden hover:shadow-xl hover:shadow-orange-900/10 transition-all duration-300 border border-zinc-800 group relative">
    <div className="relative h-64 overflow-hidden bg-zinc-800 p-4">
      <span className="absolute top-0 left-0 bg-yellow-500 text-black text-xs font-bold px-3 py-1 z-10 uppercase tracking-wide skew-x-[-10deg]">
        {product.tag}
      </span>
      <button className="absolute top-2 right-2 p-2 bg-black/40 rounded-full text-white hover:bg-orange-500 transition-colors z-10 backdrop-blur-sm">
        <Heart size={16} />
      </button>
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 mix-blend-normal"
      />
      <div className="absolute bottom-0 left-0 w-full p-2 bg-gradient-to-t from-black/90 to-transparent">
        <div className="text-yellow-400 text-xs font-bold px-2 py-1 flex items-center gap-1">
          <Star size={12} fill="#facc15" stroke="none" /> {product.rating} <span className="text-gray-400 font-normal">({product.reviews})</span>
        </div>
      </div>
    </div>
    
    <div className="p-4 bg-zinc-900">
      <h3 className="text-white font-bold text-lg mb-1 truncate uppercase">{product.name}</h3>
      <p className="text-gray-500 text-xs mb-3 font-mono">{product.category}</p>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-orange-500 font-bold text-xl">₹{product.price}</span>
        <span className="text-gray-600 text-sm line-through">₹{product.originalPrice}</span>
        <span className="text-green-500 text-xs font-bold border border-green-500 px-1 rounded-sm">
          {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
        </span>
      </div>
      <button 
        onClick={() => addToCart(product)}
        className="w-full bg-white hover:bg-orange-600 hover:text-white text-black font-bold py-3 rounded-sm transition-colors text-sm uppercase tracking-widest border border-transparent"
      >
        Add to Cart
      </button>
    </div>
  </div>
)

const Footer = () => (
  <footer className="bg-black text-gray-400 pt-16 pb-8 border-t border-zinc-800">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-1 md:col-span-1">
          <h2 className="text-white text-3xl font-black italic mb-4">HARD<span className="text-orange-500">OFIT</span></h2>
          <p className="text-sm mb-4">Equipping builders with the best since 2024.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email for newsletter" className="bg-zinc-800 rounded-sm px-4 py-2 w-full text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 border border-zinc-700" />
            <button className="bg-orange-600 rounded-sm px-4 py-2 text-white font-bold"><ChevronRight /></button>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Products</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 cursor-pointer">Power Drills</li>
            <li className="hover:text-orange-500 cursor-pointer">Hand Tools</li>
            <li className="hover:text-orange-500 cursor-pointer">Safety Equipment</li>
            <li className="hover:text-orange-500 cursor-pointer">Measuring Tools</li>
            <li className="hover:text-orange-500 cursor-pointer">Tool Storage</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Support</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 cursor-pointer">Track Order</li>
            <li className="hover:text-orange-500 cursor-pointer">Warranty Claim</li>
            <li className="hover:text-orange-500 cursor-pointer">Service Centers</li>
            <li className="hover:text-orange-500 cursor-pointer">Bulk Industrial Orders</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase">Company</h4>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-500 cursor-pointer">About HARDOFIT</li>
            <li className="hover:text-orange-500 cursor-pointer">Industrial Blog</li>
            <li className="hover:text-orange-500 cursor-pointer">Careers</li>
            <li className="hover:text-orange-500 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs">© 2024 HARDOFIT Industries. All Rights Reserved.</p>
        <div className="flex gap-4">
            <div className="w-8 h-8 rounded-sm bg-zinc-800 hover:bg-blue-600 cursor-pointer transition-colors flex items-center justify-center text-xs">FB</div>
            <div className="w-8 h-8 rounded-sm bg-zinc-800 hover:bg-pink-600 cursor-pointer transition-colors flex items-center justify-center text-xs">IG</div>
            <div className="w-8 h-8 rounded-sm bg-zinc-800 hover:bg-blue-400 cursor-pointer transition-colors flex items-center justify-center text-xs">TW</div>
        </div>
      </div>
    </div>
  </footer>
)

const App = () => {
  const [cartCount, setCartCount] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const addToCart = (product) => {
    setCartCount(prev => prev + 1)
    setNotification(`${product.name} added to cart!`)
    setTimeout(() => setNotification(null), 3000)
  }

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <div className="min-h-screen bg-black font-sans text-white selection:bg-orange-500 selection:text-white">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-5 z-50 bg-green-600 text-white px-6 py-3 rounded-sm shadow-lg animate-bounce font-bold border-l-4 border-green-800">
          {notification}
        </div>
      )}

      <Navbar 
        cartCount={cartCount} 
        isScrolled={isScrolled} 
        toggleMenu={toggleMenu} 
        isMenuOpen={isMenuOpen} 
      />
      
      <Hero />
      
      <CategorySlider />
      
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black border-l-4 border-orange-600 pl-4 uppercase italic">Top Hardware</h2>
          <a href="#" className="text-orange-500 font-bold hover:text-orange-400 uppercase text-sm tracking-wider">View All</a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>

        {/* Feature Section */}
        <div className="my-16 bg-zinc-900 rounded-sm p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between border border-zinc-800">
            <div className="z-10 md:w-1/2">
                <h4 className="text-orange-500 font-bold tracking-widest uppercase mb-2">Industrial Grade</h4>
                <h2 className="text-4xl font-black mb-4 uppercase">Titanium Series</h2>
                <p className="text-gray-400 mb-6 font-mono">Forged for durability. The new Titanium Hammer series is built to last a lifetime.</p>
                <button className="bg-white text-black font-bold py-3 px-8 rounded-sm hover:bg-gray-200 transition-colors uppercase tracking-wider">Shop Now</button>
            </div>
            <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center z-10">
                <img src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&q=80&w=500" alt="New Launch" className="shadow-2xl hover:scale-105 transition-all duration-500 max-w-xs object-cover rounded-sm" />
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600 rounded-full blur-[120px] opacity-10"></div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-black border-l-4 border-orange-600 pl-4 uppercase italic">New Arrivals</h2>
          <a href="#" className="text-orange-500 font-bold hover:text-orange-400 uppercase text-sm tracking-wider">View All</a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(4, 8).map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </main>

      {/* Trust Markers */}
      <div className="bg-zinc-900 py-12 border-t border-zinc-800">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-4 border border-zinc-800 rounded-sm hover:border-orange-600 transition-colors">
                <h3 className="text-orange-500 font-black text-xl mb-1 uppercase">Lifetime</h3>
                <p className="text-sm text-gray-400 font-mono">Warranty</p>
            </div>
            <div className="p-4 border border-zinc-800 rounded-sm hover:border-orange-600 transition-colors">
                <h3 className="text-orange-500 font-black text-xl mb-1 uppercase">30 Days</h3>
                <p className="text-sm text-gray-400 font-mono">Easy Return</p>
            </div>
            <div className="p-4 border border-zinc-800 rounded-sm hover:border-orange-600 transition-colors">
                <h3 className="text-orange-500 font-black text-xl mb-1 uppercase">Fast</h3>
                <p className="text-sm text-gray-400 font-mono">Shipping</p>
            </div>
            <div className="p-4 border border-zinc-800 rounded-sm hover:border-orange-600 transition-colors">
                <h3 className="text-orange-500 font-black text-xl mb-1 uppercase">Secure</h3>
                <p className="text-sm text-gray-400 font-mono">Payment</p>
            </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
