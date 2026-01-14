'use client';

import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [moreOpen, setMoreOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">CN</span>
            </div>
            <span className="font-bold text-gray-900">Compass Nepal</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-900 font-medium hover:text-green-600 transition-colors">
              Home
            </Link>
            <Link href="/experiences" className="text-gray-600 hover:text-green-600 transition-colors">
              All Experiences
            </Link>
            <Link href="/cultural-immersion" className="text-gray-600 hover:text-green-600 transition-colors">
              Cultural Immersion
            </Link>
            <Link href="/local-markets" className="text-gray-600 hover:text-green-600 transition-colors">
              Local Markets
            </Link>
            <Link href="/trek" className="text-gray-600 hover:text-green-600 transition-colors">
              Trekking
            </Link>
            
            <div className="relative">
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className="flex items-center gap-1 text-gray-600 hover:text-green-600 transition-colors"
              >
                More
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {moreOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 border border-gray-200">
                  <Link href="/safety" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Safety Hub
                  </Link>
                  <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600">
                    Profile
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/trip-planner"
              className="px-6 py-2.5 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-colors"
            >
              Plan my Journey
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
