import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors = {
      email: '',
      password: ''
    };
    let isValid = true;

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    if (loginError) {
      setLoginError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setLoginError('');

    // TODO: connect API endpoint
    // const response = await fetch('/api/admin/login', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(formData)
    // });

    // Simulating API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock authentication - In production, this would be handled by the API
    if (formData.email === 'admin@safenest.com' && formData.password === 'admin123') {
      // Store auth token (in production, use proper auth management)
      localStorage.setItem('adminAuth', 'true');
      navigate('/admin/dashboard');
    } else {
      setLoginError('Invalid email or password. Please try again.');
    }

    setIsLoading(false);
  };

  const handleForgotPassword = () => {
    // TODO: Implement password reset functionality
    alert('Password reset functionality will be available soon. Please contact the system administrator.');
  };

  return (
    <div className="min-h-screen bg-[#FFFBFE] font-['Roboto',sans-serif] flex">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=1600&fit=crop&auto=format"
          alt="Admin workspace"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/1200x1600/B8C1FF/ffffff?text=SafeNest+Admin';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#B8C1FF]/80 via-[#B8C1FF]/60 to-[#7ED9D0]/50" />
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#F7C8D0]/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-12">
          <div
            className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Icon name="Shield" className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">SafeNest PG</h2>
                <p className="text-white/80 text-sm">Admin Portal</p>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Manage Your<br />PG With Ease
            </h1>
            <p className="text-lg text-white/90 max-w-md leading-relaxed">
              Access the admin dashboard to manage enquiries, update content, and monitor your PG operations efficiently.
            </p>
            
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { icon: 'MessageSquare', label: 'Enquiries', value: '24' },
                { icon: 'Users', label: 'Residents', value: '86' },
                { icon: 'Calendar', label: 'Visits Today', value: '5' }
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={`p-4 bg-white/10 backdrop-blur rounded-2xl transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <Icon name={stat.icon} className="w-6 h-6 mb-2 text-white/80" />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div
            className={`lg:hidden flex items-center justify-center gap-3 mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#B8C1FF] to-[#F7C8D0] flex items-center justify-center">
              <Icon name="Shield" className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">SafeNest PG</h2>
              <p className="text-gray-500 text-sm">Admin Portal</p>
            </div>
          </div>

          {/* Login Card */}
          <div
            className={`bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="text-center mb-8">
              <div className="hidden lg:flex w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-[#B8C1FF]/20 to-[#7ED9D0]/20 items-center justify-center mb-4">
                <Icon name="Lock" className="w-8 h-8 text-[#B8C1FF]" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
              <p className="text-gray-500">Sign in to access the admin dashboard</p>
            </div>

            {/* Error Alert */}
            {loginError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                <Icon name="AlertCircle" className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{loginError}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Icon name="Mail" className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="admin@safenest.com"
                    className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${errors.email ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-[#B8C1FF] focus:ring-[#B8C1FF]/20'} outline-none transition-all focus:ring-4`}
                    autoComplete="email"
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-4 h-4" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Icon name="Lock" className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                    className={`w-full pl-12 pr-12 py-3.5 rounded-xl border ${errors.password ? 'border-red-300 bg-red-50 focus:border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:border-[#B8C1FF] focus:ring-[#B8C1FF]/20'} outline-none transition-all focus:ring-4`}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Icon name={showPassword ? 'EyeOff' : 'Eye'} className="w-5 h-5" />
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                    <Icon name="AlertCircle" className="w-4 h-4" />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-gray-300 text-[#B8C1FF] focus:ring-[#B8C1FF]"
                  />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm text-[#B8C1FF] hover:text-[#9BA8FF] font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-gradient-to-r from-[#B8C1FF] to-[#9BA8FF] text-white rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#B8C1FF]/30 transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <Icon name="LogIn" className="w-5 h-5" />
                    Sign In
                  </>
                )}
              </button>
            </form>

            {/* Demo Credentials */}
            <div className="mt-6 p-4 bg-[#7ED9D0]/10 rounded-xl border border-[#7ED9D0]/20">
              <div className="flex items-start gap-3">
                <Icon name="Info" className="w-5 h-5 text-[#7ED9D0] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Demo Credentials</p>
                  <p className="text-xs text-gray-500">
                    Email: admin@safenest.com<br />
                    Password: admin123
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Security Notice */}
          <div
            className={`mt-6 text-center transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div className="flex items-center justify-center gap-2 text-gray-500 text-sm mb-4">
              <Icon name="ShieldCheck" className="w-4 h-4 text-[#7ED9D0]" />
              <span>Secure, encrypted connection</span>
            </div>
            
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <Icon name="AlertTriangle" className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 text-left">
                  <strong>Authorized Access Only:</strong> This system is for authorized SafeNest PG administrators only. Unauthorized access attempts are logged and may be prosecuted.
                </p>
              </div>
            </div>
          </div>

          {/* Back to Website */}
          <div
            className={`mt-6 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#B8C1FF] transition-colors text-sm"
            >
              <Icon name="ArrowLeft" className="w-4 h-4" />
              Back to main website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;