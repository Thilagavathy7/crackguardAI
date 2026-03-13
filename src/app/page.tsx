'use client';

import Link from 'next/link';
import { Building2, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900">
      {/* CSS Construction Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            #1e293b,
            #1e293b 10px,
            #0f172a 10px,
            #0f172a 20px
          )`
        }}></div>
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-slate-900/90 to-slate-900/95 z-0"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        {/* Logo - Cracked Building */}
        <div className="mx-auto h-28 w-28 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl border-4 border-white/30">
          <svg 
            viewBox="0 0 100 100" 
            className="h-20 w-20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Building base */}
            <path 
              d="M20 80 L25 30 L50 25 L75 30 L80 80 Z" 
              fill="#1e293b"
            />
            {/* Windows */}
            <rect x="35" y="40" width="8" height="8" fill="#64748b"/>
            <rect x="50" y="38" width="8" height="8" fill="#64748b"/>
            <rect x="35" y="55" width="8" height="8" fill="#64748b"/>
            <rect x="50" y="53" width="8" height="8" fill="#64748b"/>
            <rect x="35" y="70" width="8" height="8" fill="#64748b"/>
            <rect x="50" y="68" width="8" height="8" fill="#64748b"/>
            <rect x="65" y="42" width="8" height="8" fill="#64748b"/>
            <rect x="65" y="57" width="8" height="8" fill="#64748b"/>
            {/* Crack */}
            <path 
              d="M45 25 L48 35 L42 40 L50 50 L45 60 L52 70 L48 80" 
              stroke="#dc2626" 
              strokeWidth="3" 
              fill="none"
            />
            <path 
              d="M48 35 L55 38" 
              stroke="#dc2626" 
              strokeWidth="2" 
              fill="none"
            />
            <path 
              d="M42 40 L38 45" 
              stroke="#dc2626" 
              strokeWidth="2" 
              fill="none"
            />
          </svg>
        </div>

        {/* Main Title - BRIGHTER */}
        <h1 className="text-6xl md:text-7xl font-bold mb-4 drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] text-white" style={{textShadow: '0 0 30px rgba(255,255,255,0.5), 0 0 60px rgba(59,130,246,0.3)'}}>
          CrackGuard AI
        </h1>
        
        {/* Subtitle - Construction Quality Checker */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 drop-shadow-lg text-blue-300">
          Construction Quality Checker
        </h2>

        {/* Description */}
        <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto drop-shadow-md leading-relaxed">
          AI Model to Detect Cracks in Buildings using advanced Convolutional Neural Networks for structural health monitoring
        </p>

        {/* Feature badge - Only Building Inspection */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
            <Building2 className="h-5 w-5 mr-2 text-blue-400" />
            <span className="text-lg font-medium">Building Inspection</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/auth/login" 
            className="inline-flex items-center px-10 py-4 bg-blue-600 rounded-xl font-bold text-lg hover:bg-blue-500 transition-all transform hover:scale-105 shadow-xl"
          >
            Login
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link 
            href="/auth/signup" 
            className="inline-flex items-center px-10 py-4 bg-white/10 border-2 border-white/40 rounded-xl font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm"
          >
            Sign Up
          </Link>
        </div>

        {/* Footer text - CORRECT DATASET */}
        <p className="mt-12 text-sm text-gray-400 drop-shadow">
          Powered by TensorFlow CNN • Concrete Crack Images for Classification (METU Dataset, 2019)
        </p>
      </div>
    </div>
  );
}