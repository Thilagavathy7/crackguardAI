'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Check, X, HardHat, Building2, Shield } from 'lucide-react';

export default function SignupPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const validatePassword = (password: string) => {
    const rules = [
      { test: password.length >= 4, label: 'At least 4 characters' },
      { test: /[A-Z]/.test(password), label: 'One uppercase letter (A-Z)' },
      { test: /[a-z]/.test(password), label: 'One lowercase letter (a-z)' },
      { test: /[0-9]/.test(password), label: 'One number (0-9)' },
      { test: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password), label: 'One special symbol (!@#$...)' },
    ];
    return rules;
  };

  const passwordRules = validatePassword(formData.password);
  const isPasswordValid = passwordRules.every(rule => rule.test);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isPasswordValid) {
      setError('Please meet all password requirements');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Signup failed');
      }

      router.push('/auth/login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="max-w-md w-full space-y-6 bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl relative z-10 border border-white/20">
        <div className="text-center">
          {/* Logo with construction theme */}
          <div className="mx-auto h-20 w-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center overflow-hidden border-4 border-blue-100 shadow-lg shadow-blue-600/30">
            <HardHat className="h-10 w-10 text-white" />
          </div>
          
          <h2 className="mt-4 text-3xl font-bold text-gray-900">Create Account</h2>
          <p className="mt-2 text-sm text-gray-600 flex items-center justify-center gap-2">
            <Building2 className="h-4 w-4 text-blue-600" />
            Join CrackGuard AI Inspection Team
          </p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded-r-lg text-sm flex items-center">
              <Shield className="h-4 w-4 mr-2 flex-shrink-0" />
              {error}
            </div>
          )}

          <div className="group">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all group-hover:border-blue-300"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="group">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              className="block w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all group-hover:border-blue-300"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="group">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                className={`block w-full px-4 py-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all pr-12
                  ${formData.password && !isPasswordValid ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'}
                  ${formData.password && isPasswordValid ? 'border-green-500 focus:ring-green-500 focus:border-green-500' : ''}`}
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-4 flex items-center hover:bg-gray-100 rounded-r-xl transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5 text-gray-500" /> : <Eye className="h-5 w-5 text-gray-500" />}
              </button>
            </div>
          </div>

          {/* Password Requirements - Modern Card */}
          <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl p-4 space-y-2 border border-gray-100">
            <p className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
              <Shield className="h-4 w-4 mr-2 text-blue-600" />
              Password Requirements:
            </p>
            {passwordRules.map((rule, idx) => (
              <div key={idx} className="flex items-center space-x-3 text-sm transition-all duration-300">
                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300
                  ${rule.test ? 'bg-green-100 scale-110' : 'bg-gray-100'}`}>
                  {rule.test ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-gray-400" />
                  )}
                </div>
                <span className={`transition-colors duration-300 ${rule.test ? 'text-green-700 font-medium' : 'text-gray-600'}`}>
                  {rule.label}
                </span>
              </div>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading || !isPasswordValid}
            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] transition-all duration-200"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating account...
              </>
            ) : (
              <>
                <HardHat className="h-4 w-4 mr-2" />
                Create Account
              </>
            )}
          </button>

          <div className="text-center pt-2">
            <Link 
              href="/auth/login" 
              className="text-sm text-blue-600 hover:text-blue-800 font-medium hover:underline transition-all"
            >
              Already have an account? Sign in
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}