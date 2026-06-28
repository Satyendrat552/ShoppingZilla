import React, { useState } from 'react';
import { ShoppingBag, ShoppingCart, ArrowRight, Star, Heart, ShieldCheck, Truck, RotateCcw, Eye } from 'lucide-react';

const Home = () => {
  // Shopping Cart State (Basic count badge ke liye)
  const [cartCount, setCartCount] = useState(3);

  // Dummy Products Data
  const products = [
    {
      id: 1,
      title: "Premium Wireless Headphones",
      price: "₹4,999",
      oldPrice: "₹7,999",
      rating: 4.8,
      reviews: 124,
      tag: "Best Seller",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      id: 2,
      title: "Minimalist Smart Watch Series 5",
      price: "₹2,499",
      oldPrice: "₹3,999",
      rating: 4.5,
      reviews: 88,
      tag: "Trending",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      id: 3,
      title: "Ergonomic Leather Sneakers",
      price: "₹3,199",
      oldPrice: "₹5,499",
      rating: 4.7,
      reviews: 210,
      tag: "New Arrival",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      id: 4,
      title: "Ultra-Portable Bluetooth Speaker",
      price: "₹1,899",
      oldPrice: "₹2,999",
      rating: 4.4,
      reviews: 65,
      tag: "15% OFF",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen font-sans text-gray-800">
      
      {/* Mini Navigation Bar Bar (For Cart Preview) */}
      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 font-black text-2xl tracking-wider text-gray-900">
            <ShoppingBag className="w-7 h-7 text-blue-600" />
            <span>SHOP<span className="text-blue-600">ZILLA</span></span>
          </div>
          
          <button className="relative bg-gray-100 hover:bg-gray-200 p-2.5 rounded-full transition-colors cursor-pointer group">
            <ShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-blue-600 transition-colors" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900 text-white py-24 px-6 overflow-hidden">
        {/* Background Decorative Blur Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Hero Left: Text Content */}
          <div className="space-y-6 text-center lg:text-left">
            <span className="inline-block bg-blue-500/20 text-blue-300 font-semibold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-blue-500/30">
              ⚡ Mega Monsoon Sale - Up to 50% OFF
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
              Upgrade Your Style, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                Elevate Your Life.
              </span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Discover the world's leading brands and trending tech products—all just a click away. Shop with confidence, backed by fast delivery and trusted service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
              <button className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/30 cursor-pointer transform hover:-translate-y-0.5">
                Shop Now <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl transition-all backdrop-blur-sm cursor-pointer border border-white/10">
                View Collections
              </button>
            </div>
          </div>

          {/* Hero Right: Creative Image Showcase */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2rem] rotate-6 overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600&h=600" 
                alt="Shopping Hero Showcase" 
                className="w-full h-full object-cover -rotate-6 scale-110 transition-transform duration-500 group-hover:scale-115"
              />
            </div>
            {/* Float Card 1 */}
            <div className="absolute top-10 left-4 sm:left-10 bg-white text-gray-900 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">✓</div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase">Trusted Delivery</p>
                <p className="text-sm font-black">100% Secure Package</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Features */}
      <section className="bg-white border-b border-gray-100 py-8 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Free & Fast Shipping</h3>
              <p className="text-sm text-gray-500">Enjoy free delivery on all prepaid orders.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Easy 7-Days Returns</h3>
              <p className="text-sm text-gray-500">Not satisfied? No worries—return it with ease.</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Secure Payments</h3>
              <p className="text-sm text-gray-500">Secure payments via UPI, cards, and net banking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Products Grid */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 text-center sm:text-left">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Trending Right Now</h2>
            <p className="text-gray-500 mt-1">Top-Rated Premium Products Loved by Our Customers</p>
          </div>
          <button className="text-blue-600 font-bold inline-flex items-center gap-1 hover:gap-2 transition-all cursor-pointer">
            Explore All Products <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Product Cards Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between relative">
              
              {/* Product Badge / Tag */}
              <span className="absolute top-3 left-3 bg-gray-900 text-white text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 rounded-md z-10 shadow-sm">
                {product.tag}
              </span>

              {/* Product Image Area */}
              <div className="relative bg-gray-100 pt-[100%] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Wishlist Button Overlay */}
                <button className="absolute top-3 right-3 bg-white hover:bg-red-50 p-2 rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
                  <Heart className="w-4 h-4 fill-current" />
                </button>
              </div>

              {/* Product Body Details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  {/* Rating Badge */}
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{product.rating}</span>
                    <span className="text-gray-400 font-normal">({product.reviews})</span>
                  </div>
                  
                  <h3 className="font-bold text-gray-800 text-base line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>
                </div>

                {/* Price and Call-To-Action Area */}
                <div className="mt-5 pt-3 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-black text-gray-900">{product.price}</span>
                    <span className="block text-xs text-gray-400 line-through font-semibold">{product.oldPrice}</span>
                  </div>
                  
                  {/* Add To Cart Trigger */}
                  <button 
                    onClick={() => setCartCount(prev => prev + 1)}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-all shadow-md shadow-blue-600/10 active:scale-95 cursor-pointer"
                    title="Add to Cart"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;