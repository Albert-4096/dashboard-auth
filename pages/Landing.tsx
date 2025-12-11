import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, TrendingUp, Users } from 'lucide-react';
import { Button } from '../components/Button';

export const Landing = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-forest-50 to-white -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-earth-900 tracking-tight mb-6">
            Secure Insights for <span className="text-forest-600">Modern Founders</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed">
            The authenticated dashboard solution built for speed, security, and growth. 
            Access your exclusive data in a beautifully designed, distraction-free environment.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/signup">
              <Button className="sm:w-auto px-8 py-3 text-lg">
                Get Started
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="sm:w-auto px-8 py-3 text-lg">
                Member Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-forest-100 rounded-lg flex items-center justify-center text-forest-600 mb-4">
                <Lock size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900 mb-2">Secure Auth</h3>
              <p className="text-gray-600">Enterprise-grade session management ensuring your data stays private and protected.</p>
            </div>
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-terracotta-500/10 rounded-lg flex items-center justify-center text-terracotta-600 mb-4">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900 mb-2">Growth Metrics</h3>
              <p className="text-gray-600">Visualized data points that matter most to early-stage founders and executives.</p>
            </div>
            <div className="p-6 rounded-2xl bg-stone-50 border border-stone-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center text-teal-700 mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold text-earth-900 mb-2">Team Sync</h3>
              <p className="text-gray-600">Seamlessly collaborate with your co-founders in a unified dashboard environment.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};