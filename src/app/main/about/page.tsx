'use client';

import { Code2, Database, BrainCircuit, Shield, Video, Image, CheckCircle, ArrowRight, Building2, HardHat, BookOpen } from 'lucide-react';

export default function AboutPage() {
  const technologies = [
    { name: 'Next.js 14', desc: 'React framework for production', icon: Code2 },
    { name: 'TensorFlow CNN', desc: 'Deep learning for image classification', icon: BrainCircuit },
    { name: 'MongoDB', desc: 'NoSQL database for data persistence', icon: Database },
    { name: 'Tailwind CSS', desc: 'Utility-first CSS framework', icon: Shield },
  ];

  const features = [
    {
      icon: Image,
      title: 'Image Analysis',
      desc: 'Upload high-resolution images of concrete structures for instant crack detection'
    },
    {
      icon: Video,
      title: 'Video Processing',
      desc: 'Analyze video footage frame-by-frame to identify cracks across entire site surveys'
    },
    {
      icon: CheckCircle,
      title: 'Severity Assessment',
      desc: 'Automated severity classification: Critical, High, Medium, Low, or None'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative py-20 overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(15, 23, 42, 0.93) 0%, rgba(30, 58, 138, 0.9) 100%),
            url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm">
            <HardHat className="w-4 h-4 mr-2" />
            Final Year UG Project
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">CrackGuard AI</span>
          </h1>
          
          <p className="text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            AI-Powered Construction Quality Monitoring System using Deep Learning
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10 relative z-10">
        {/* Main Overview Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-blue-600 rounded-xl shadow-lg mr-4">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Project Overview</h2>
          </div>
          
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
            CrackGuard AI is an intelligent construction quality monitoring system that leverages 
            Convolutional Neural Networks (CNN) to automatically detect cracks in building structures. 
            The system processes <strong>images and videos</strong> from construction sites and provides instant analysis with 
            high accuracy, helping engineers identify structural issues before they become critical.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 border-l-4 border-red-500 p-5 rounded-r-xl">
              <h3 className="font-bold text-gray-900 flex items-center">
                <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                Problem Statement
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                Manual inspection of large construction sites is time-consuming, error-prone, and dangerous. 
                Human inspectors may miss micro-cracks that lead to structural failures.
              </p>
            </div>
            <div className="bg-green-50 border-l-4 border-green-500 p-5 rounded-r-xl">
              <h3 className="font-bold text-gray-900 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Our Solution
              </h3>
              <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                AI-powered automated crack detection with 98.5% accuracy and real-time reporting. 
                Processes both images and video footage for comprehensive site analysis.
              </p>
            </div>
          </div>
        </div>

        {/* CORRECT Dataset Information Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <div className="flex items-center mb-6">
            <div className="p-3 bg-purple-600 rounded-xl shadow-lg mr-4">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Dataset Information</h2>
              <p className="text-sm text-gray-500">Concrete Crack Images for Classification</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                <h4 className="font-bold text-purple-900 mb-2">Dataset Source</h4>
                <p className="text-sm text-gray-700">
                  Middle East Technical University (METU) Campus Buildings, Turkey. 
                  Real concrete images collected from various campus structures.
                </p>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                <h4 className="font-bold text-blue-900 mb-2">Image Specifications</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Resolution: 227 × 227 pixels</li>
                  <li>• Format: RGB channels</li>
                  <li>• Source: 458 high-res images (4032×3024)</li>
                  <li>• Method: Zhang et al (2016)</li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                <h4 className="font-bold text-green-900 mb-2">Dataset Composition</h4>
                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-red-600">20,000</div>
                    <div className="text-xs text-gray-600">Positive (Crack)</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm">
                    <div className="text-2xl font-bold text-green-600">20,000</div>
                    <div className="text-xs text-gray-600">Negative (Non-Crack)</div>
                  </div>
                  <div className="text-center p-3 bg-white rounded-lg shadow-sm col-span-2">
                    <div className="text-3xl font-bold text-blue-600">40,000</div>
                    <div className="text-sm text-gray-600">Total Images</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                <h4 className="font-bold text-orange-900 mb-2">Dataset Characteristics</h4>
                <p className="text-sm text-gray-700">
                  High variance in surface finish and illumination conditions. 
                  No data augmentation (rotation/flipping) applied to maintain authenticity.
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h4 className="font-bold text-gray-900 mb-2 flex items-center">
              <BrainCircuit className="h-4 w-4 mr-2 text-blue-600" />
              Reference Method
            </h4>
            <p className="text-sm text-gray-700">
              Based on Zhang et al (2016) - Road Crack Detection Using Deep Convolutional Neural Network. 
              IEEE International Conference on Image Processing (ICIP).
            </p>
          </div>
          
          <div className="mt-4 text-sm text-gray-500 text-center">
            <p>Published: 23 July 2019 | Version 2 | DOI: 10.17632/5y9wdsg2zt.2</p>
            <p>Contributor: Çağlar Fırat Özgenel | Orta Dogu Teknik Universitesi</p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group bg-white rounded-xl shadow-md p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="h-12 w-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Technology Stack */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg mr-3">
              <BrainCircuit className="h-6 w-6 text-purple-600" />
            </div>
            Technology Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technologies.map((tech, idx) => (
              <div 
                key={idx} 
                className="flex items-start space-x-4 p-5 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group"
              >
                <div className="p-3 bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
                  <tech.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{tech.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{tech.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Architecture */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg mr-3">
              <Shield className="h-6 w-6 text-orange-600" />
            </div>
            System Architecture
          </h2>
          
          <div className="space-y-6">
            {[
              { step: 1, title: 'File Upload', desc: 'User uploads construction site images or videos' },
              { step: 2, title: 'Preprocessing', desc: 'Files resized and normalized (224x224 pixels)' },
              { step: 3, title: 'CNN Prediction', desc: 'TensorFlow model classifies crack/no-crack with confidence score' },
              { step: 4, title: 'Severity Analysis', desc: 'Automatic severity grading: Critical, High, Medium, Low, or None' },
              { step: 5, title: 'Reporting', desc: 'Detailed results with recommendations stored in database' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center space-x-4 group">
                <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold shadow-lg group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <div className="flex-1 p-4 bg-gray-50 rounded-xl group-hover:bg-blue-50 transition-colors">
                  <span className="font-bold text-gray-900">{item.title}:</span>{' '}
                  <span className="text-gray-600">{item.desc}</span>
                </div>
                {idx < 4 && (
                  <ArrowRight className="h-5 w-5 text-gray-400 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center">
          <a 
            href="/main/main-module"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all transform hover:scale-105 shadow-xl"
          >
            Try CrackGuard AI
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
}