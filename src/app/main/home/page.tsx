'use client';

import Link from 'next/link';
import { Shield, Camera, Brain, ArrowRight, CheckCircle, AlertTriangle, PlayCircle, Building2, Video, FileImage } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: Brain,
      title: 'CNN Deep Learning',
      desc: 'Advanced convolutional neural networks trained on 40,000 concrete crack images from METU Campus',
    },
    {
      icon: Camera,
      title: 'Image & Video Analysis',
      desc: 'Upload construction site photos or videos for instant crack detection ',
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      desc: 'Automated structural health monitoring for compliance and safety',
    },
  ];

  // CORRECT dataset stats
  const stats = [
    { label: 'Total Images', value: '40,000' },
    { label: 'Crack Images', value: '20,000' },
    { label: 'Non-Crack Images', value: '20,000' },
    { label: 'Image Size', value: '227×227' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - CLEAN DESIGN */}
      <div className="relative bg-slate-900">
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-slate-900/60"></div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6">
              <Building2 className="w-4 h-4 mr-2" />
              Structural Health Monitoring
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              AI-Powered{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Crack Detection
              </span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Protect structural integrity with deep learning technology. 
              Detect cracks in buildings, and infrastructure automatically using advanced CNN models.
            </p>

            {/* Stats - REALISTIC NUMBERS */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center bg-white/10 rounded-xl px-6 py-4 border border-white/10">
                  <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/main/main-module"
                className="inline-flex items-center px-8 py-4 bg-blue-600 rounded-xl font-semibold hover:bg-blue-500 transition-all transform hover:scale-105 shadow-lg text-white"
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Start Inspection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="/main/about"
                className="inline-flex items-center px-8 py-4 bg-white/10 border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition-all text-white"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>

        {/* CLEAN: Sharp bottom edge with no blur */}
        <div className="h-0"></div>
      </div>

      {/* Features Section - NO GAP, CLEAN TRANSITION */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mt-4 text-gray-600">Three simple steps to ensure structural safety</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div 
                key={idx} 
                className="group bg-white rounded-2xl shadow-md p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="h-14 w-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Secure Your Infrastructure?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Use AI to prevent structural failures.
          </p>
          <Link
            href="/main/main-module"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all transform hover:scale-105 shadow-xl"
          >
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}