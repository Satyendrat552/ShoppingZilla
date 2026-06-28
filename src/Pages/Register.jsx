import React, { useState } from 'react';
import { ShoppingBag, User, Mail, Lock, Phone, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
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

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeTerms) {
      alert("Kripya Terms & Conditions ko accept karein.");
      return;
    }
    alert(`Badhai ho ${formData.fullName}! Aapka account successfully create ho gaya hai.`);
    console.log("Registered Data:", formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex items-center justify-center lg:p-6">
      
      {/* Container Card */}
      <div className="bg-white w-full max-w-6xl lg:rounded-3xl shadow-xl lg:border border-gray-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-screen lg:min-h-[700px]">
        
        {/* Left Side: Premium Marketing Banner (5 Columns wide) */}
        <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-tr from-blue-700 via-indigo-800 to-indigo-950 text-white p-12 flex-col justify-between relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-indigo-500/30 rounded-full blur-2xl -ml-20 -mb-20"></div>

          {/* Logo */}
          <div className="flex items-center gap-2 font-black text-2xl tracking-wider relative z-10">
            <ShoppingBag className="w-7 h-7 text-blue-300" />
            <span>SHOP<span className="text-blue-300">ZILLA</span></span>
          </div>

          {/* Core Perks Pitch */}
          <div className="space-y-8 relative z-10 my-auto">
            <h2 className="text-4xl font-black leading-tight">
              Join the Ultimate Shopping Club.
            </h2>
            <p className="text-blue-100/80 text-base leading-relaxed">
            Create an account and unlock exclusive benefits available only to our registered users.
            </p>
            
            {/* Perks Checklist */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-blue-300 text-xs font-bold">✓</div>
                <p className="text-sm font-semibold text-gray-200">Flat ₹200 Cashback on Your First Order</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-blue-300 text-xs font-bold">✓</div>
                <p className="text-sm font-semibold text-gray-200">Super-fast 1-Click checkout processing</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-blue-300 text-xs font-bold">✓</div>
                <p className="text-sm font-semibold text-gray-200">Order tracking aur instant return facility</p>
              </div>
            </div>
          </div>

          {/* Trust Footnote */}
          <div className="flex items-center gap-2 text-xs text-blue-200/60 relative z-10">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Your data is protected with 256-bit encryption.</span>
          </div>
        </div>

        {/* Right Side: Register Form (7 Columns wide) */}
        <div className="col-span-1 lg:col-span-7 p-6 sm:p-12 md:p-16 flex flex-col justify-center">
          
          {/* Mobile View Logo Header */}
          <div className="flex lg:hidden items-center gap-2 font-black text-xl tracking-wider text-gray-900 mb-8 justify-center">
            <ShoppingBag className="w-6 h-6 text-blue-600" />
            <span>SHOP<span className="text-blue-600">ZILLA</span></span>
          </div>

          {/* Header */}
          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">Create Your Account</h1>
            <p className="text-sm text-gray-500">Fill in the details below to start shopping.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleRegisterSubmit} className="space-y-5">
            
            {/* Full Name Input */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Rahul Kumar"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm bg-gray-50/50 focus:bg-white"
                />
              </div>
            </div>

            {/* Email Address & Phone Number (Grid for clean layout) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Email */}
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
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm bg-gray-50/50 focus:bg-white"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Phone Number</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    maxLength="10"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm bg-gray-50/50 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Password</label>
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
                  placeholder="Kam se kam 8 characters"
                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm bg-gray-50/50 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className="flex items-start pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-gray-600 select-none">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  required
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span>
                 I agree to Shopzilla's <span className="text-blue-600 font-bold hover:underline">Terms of Service</span> and <span className="text-blue-600 font-bold hover:underline">I agree</span>to the Privacy.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/10 cursor-pointer text-sm tracking-wide mt-3 active:scale-[0.99]"
            >
              Register Now <ArrowRight className="w-4 h-4" />
            </button>

          </form>

          {/* Footer Navigation */}
          <div className="mt-8 text-center border-t border-gray-100 pt-6">
            <p className="text-sm text-gray-500">
             Already have an account?{' '}
              <a
                href="/login" 
                className="text-blue-600 font-bold hover:underline cursor-pointer transition-all ml-0.5"
              >
                Sign In Here
              </a>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Register;