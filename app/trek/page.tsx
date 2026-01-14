'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, TrendingUp, Heart, Mountain, Users } from 'lucide-react';
import { useState } from 'react';

export default function Trekking() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const treks = [
    {
      id: 1,
      name: 'Everest Base Camp Trek',
      region: 'Everest',
      difficulty: 'Advanced',
      duration: '14 days',
      maxAltitude: '5,364m',
      rating: 4.9,
      reviews: 234,
      price: 1800,
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      badge: 'Best Seller',
      badgeColor: 'red',
    },
    {
      id: 2,
      name: 'Annapurna Circuit',
      region: 'Annapurna',
      difficulty: 'Intermediate',
      duration: '14 days',
      maxAltitude: '5,416m',
      rating: 4.8,
      reviews: 189,
      price: 1200,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      badge: 'Popular',
      badgeColor: 'orange',
    },
    {
      id: 3,
      name: 'Langtang Valley Trek',
      region: 'Langtang',
      difficulty: 'Moderate',
      duration: '8 days',
      maxAltitude: '4,984m',
      rating: 4.7,
      reviews: 156,
      price: 800,
      image: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?w=800',
      badge: 'Scenic',
      badgeColor: 'blue',
    },
    {
      id: 4,
      name: 'Manaslu Circuit Trek',
      region: 'Manaslu',
      difficulty: 'Advanced',
      duration: '16 days',
      maxAltitude: '5,106m',
      rating: 4.9,
      reviews: 98,
      price: 1500,
      image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?w=800',
      badge: 'Remote',
      badgeColor: 'purple',
    },
    {
      id: 5,
      name: 'Gokyo Lake Trek',
      region: 'Everest',
      difficulty: 'Intermediate',
      duration: '12 days',
      maxAltitude: '5,357m',
      rating: 4.8,
      reviews: 145,
      price: 1400,
      image: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800',
      badge: 'Scenic',
      badgeColor: 'cyan',
    },
    {
      id: 6,
      name: 'Upper Mustang Trek',
      region: 'Mustang',
      difficulty: 'Moderate',
      duration: '10 days',
      maxAltitude: '3,840m',
      rating: 4.9,
      reviews: 112,
      price: 1600,
      image: 'https://images.unsplash.com/photo-1618346136472-090de1934a23?w=800',
      badge: 'Cultural',
      badgeColor: 'yellow',
    },
    {
      id: 7,
      name: 'Annapurna Base Camp Trek',
      region: 'Annapurna',
      difficulty: 'Moderate',
      duration: '10 days',
      maxAltitude: '4,130m',
      rating: 4.8,
      reviews: 201,
      price: 900,
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
      badge: 'Popular',
      badgeColor: 'orange',
    },
    {
      id: 8,
      name: 'Poon Hill Trek',
      region: 'Annapurna',
      difficulty: 'Easy',
      duration: '5 days',
      maxAltitude: '3,210m',
      rating: 4.6,
      reviews: 287,
      price: 450,
      image: 'https://images.unsplash.com/photo-1570977773131-a8f0f24c699f?w=800',
      badge: 'Beginner Friendly',
      badgeColor: 'green',
    },
    {
      id: 9,
      name: 'Three Passes Trek',
      region: 'Everest',
      difficulty: 'Expert',
      duration: '18 days',
      maxAltitude: '5,545m',
      rating: 5.0,
      reviews: 67,
      price: 2200,
      image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800',
      badge: 'Challenge',
      badgeColor: 'red',
    },
  ];

  const trekFeatures = [
    {
      title: 'Expert Sherpa Guides',
      description: 'Certified guides with decades of mountain experience',
      icon: '👨‍🏫',
    },
    {
      title: 'Safety First',
      description: 'Comprehensive safety protocols and emergency support',
      icon: '🛡️',
    },
    {
      title: 'All-Inclusive Packages',
      description: 'Permits, accommodation, meals, and equipment included',
      icon: '📦',
    },
    {
      title: 'Small Groups',
      description: 'Personalized attention with limited group sizes',
      icon: '👥',
    },
  ];

  const badgeColors: Record<string, string> = {
    red: 'bg-red-500',
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    cyan: 'bg-cyan-500',
    yellow: 'bg-yellow-500',
    green: 'bg-green-500',
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920"
            alt="Nepal Trekking"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>

        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              Trekking in Nepal
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-gray-200"
            >
              Discover world-class trekking routes from beginner-friendly trails<br />to challenging high-altitude expeditions
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/trip-planner"
                className="px-8 py-4 bg-green-500 text-white rounded-full font-semibold text-lg hover:bg-green-600 transition-colors shadow-lg"
              >
                Plan Your Trek
              </Link>
              <Link
                href="/safety"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-colors border border-white/30"
              >
                Safety Information
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Trek Features */}
      <div className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Trek With Us?</h2>
            <p className="text-gray-600 text-lg">
              Professional service and expert guidance for the journey of a lifetime
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trekFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-100 py-6 px-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-gray-900">Filter by:</span>
            
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Regions</option>
              <option value="Everest">Everest Region</option>
              <option value="Annapurna">Annapurna Region</option>
              <option value="Langtang">Langtang Region</option>
              <option value="Manaslu">Manaslu Region</option>
              <option value="Mustang">Mustang Region</option>
            </select>

            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
        </div>
      </div>

      {/* Treks Grid */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-gray-900">Featured Treks</h2>
            <p className="text-gray-600">{treks.length} treks available</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treks.map((trek) => (
              <motion.div
                key={trek.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64">
                  <img
                    src={trek.image}
                    alt={trek.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute top-4 left-4 ${badgeColors[trek.badgeColor]} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {trek.badge}
                  </div>
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <Heart className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    {trek.region} Region
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{trek.name}</h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Difficulty:</span>
                      <span className="font-semibold text-gray-900">{trek.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Max Altitude:</span>
                      <span className="font-semibold text-gray-900">{trek.maxAltitude}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{trek.rating}</span>
                      <span className="text-gray-500 text-sm">({trek.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {trek.duration}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-sm text-gray-600">From</span>
                      <div className="text-2xl font-bold text-gray-900">${trek.price}</div>
                    </div>
                    <Link
                      href={`/trek/${trek.id}`}
                      className="px-6 py-2 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-colors"
                    >
                      View Trek
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Not Sure Which Trek Is Right for You?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Use our interactive trip planner to get personalized trek recommendations
          </p>
          <Link
            href="/trip-planner"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:shadow-xl transition-shadow"
          >
            Start Trip Planner
          </Link>
        </div>
      </div>
    </main>
  );
}
