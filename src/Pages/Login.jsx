import React, { useState } from 'react';
import { ShoppingBag, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';

const Login = () => {
  // 'login' ya 'register' toggle karne ke liye state
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    agreeTerms: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      alert(`Welcome Back! Logging in with: ${formData.email}`);
    } else {
      alert(`Account Created successfully for: ${formData.name}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex items-center justify-center p-4">
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-br from-blue-600 to-indigo-800 -z-10 rounded-b-[2.5rem] shadow-md"></div>

      {/* Main Container Card */}
      <div className="bg-white w-full max-w-5xl rounded-3xl shadow-xl border border-gray-100 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
        
        {/* Left Side: Creative Brand Banner (5 Columns wide) */}
        <div className="hidden md:flex md:col-span-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 text-white p-10 flex-col justify-between relative overflow-hidden">
          {/* Decorative Blur Circles */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl"></div>
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2 font-black text-xl tracking-wider relative z-10">
            <ShoppingBag className="w-6 h-6 text-blue-400" />
            <span>SHOP<span className="text-blue-400">ZILLA</span></span>
          </div>

          {/* Dynamic Content based on State */}
          <div className="space-y-4 relative z-10">
            <h2 className="text-3xl font-black leading-tight">
              {isLogin ? "Welcome Back, Friend!" : "Start Your Journey With Us"}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {isLogin 
                ? "Apne account me login karein aur trending products par chal rahe deals ka faida uthayein." 
                : "Aaj hi register karein aur premium members-only discounts aur fast checkout ka access payein."}
            </p>
          </div>

          {/* Bottom Trust Badge */}
          <p className="text-xs text-gray-500 relative z-10 font-medium">
            ✓ 100% Secure & Encrypted Connection
          </p>
        </div>

        {/* Right Side: Form Container (7 Columns wide) */}
        <div className="col-span-1 md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
          
          {/* Mobile Brand Logo Header */}
          <div className="flex md:hidden items-center gap-2 font-black text-xl tracking-wider text-gray-900 mb-6 justify-center">
            <ShoppingBag className="w-6 h-6 text-blue-600" />
            <span>SHOP<span className="text-blue-600">ZILLA</span></span>
          </div>

          {/* Form Header */}
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
              {isLogin ? "Sign In to Account" : "Create New Account"}
            </h1>
            <p className="text-sm text-gray-500">
              {isLogin ? "Niche apni details bhar kar login karein." : "Apni basic information fill karke shuru karein."}
            </p>
          </div>

          {/* Form Action */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Full Name Input (Sirf Register Form ke liye) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Rahul Kumar"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>
            )}

            {/* Email Address Input */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="rahul@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">Password</label>
                {isLogin && (
                  <a href="#forgot" className="text-xs font-semibold text-blue-600 hover:underline">
                    Forgot Password?
                  </a>
                )}
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                />
                {/* Password Visibility Toggle Eye */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Terms and Conditions / Remember Me */}
            <div className="flex items-center">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-600 select-none">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                {isLogin ? (
                  <span>Remember device for 30 days</span>
                ) : (
                  <span>I agree to the <span className="text-blue-600 underline">Terms & Conditions</span></span>
                )}
              </label>
            </div>

            {/* Submit Action Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md shadow-blue-600/10 cursor-pointer text-sm tracking-wide mt-2"
            >
              {isLogin ? "Sign In" : "Create Account"} <ArrowRight className="w-4 h-4" />
            </button>

          </form>

          {/* Bottom Switch Mode Toggle */}
          <div className="mt-8 text-center border-t border-gray-100 pt-6">
            <p className="text-sm text-gray-500">
              {isLogin ? "Naya account banana hai?" : "Pehle se account hai?"}{' '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setShowPassword(false); // reset visibility state
                }}
                className="text-blue-600 font-bold hover:underline cursor-pointer transition-all ml-1"
              >
                {isLogin ? "Sign Up Now" : "Sign In Here"}
              </button>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;