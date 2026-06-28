import React from 'react';

const Products = () => {
  // 100 Dummy Products ka Array dynamic tarike se generate kiya
  const products = Array.from({ length: 100 }, (_, index) => ({
    id: index + 1,
    name: `Premium Product ${index + 1}`,
    price: (Math.random() * 100 + 10).toFixed(2), // Random price between $10 and $110
    rating: (Math.random() * 2 + 3).toFixed(1),   // Random rating between 3.0 and 5.0
    image: `https://picsum.photos/300/300?random=${index + 1}`, // Har card ke liye alag image
    category: index % 2 === 0 ? "Electronics" : "Fashion",
  }));

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          Our Trending Products ({products.length})
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
          Explore our massive collection of high-quality items.
        </p>
      </div>

      {/* Grid Layout: Responsive columns (1 on mobile, 2 on sm, 3 on md, 4 on lg) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col justify-between group"
          >
            {/* Product Image Section */}
            <div className="relative overflow-hidden bg-gray-200 aspect-square">
              <img 
                src={product.image} 
                alt={product.name}
                loading="lazy" // Performance ke liye lazy loading zaroori hai (100 images hain)
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow">
                {product.category}
              </span>
            </div>

            {/* Product Details Section */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-400">ID: #{product.id}</span>
                  {/* Star Rating */}
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-semibold text-gray-600">{product.rating}</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-200 line-clamp-1">
                  {product.name}
                </h3>
              </div>

              {/* Price and Action Button */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xl font-black text-gray-900">${product.price}</span>
                <button className="bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;