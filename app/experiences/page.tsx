'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Users, Heart, Filter } from 'lucide-react';
import { useState } from 'react';

export default function AllExperiences() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');

  const experiences = [
    {
      id: 1,
      name: 'Everest Base Camp Trek',
      region: 'Everest',
      difficulty: 'Advanced',
      duration: '14 days',
      rating: 4.9,
      reviews: 234,
      price: 1800,
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      type: 'Trekking',
      badge: 'Best Seller',
    },
    {
      id: 2,
      name: 'Annapurna Circuit',
      region: 'Annapurna',
      difficulty: 'Intermediate',
      duration: '14 days',
      rating: 4.8,
      reviews: 189,
      price: 1200,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      type: 'Trekking',
      badge: 'Popular',
    },
    {
      id: 3,
      name: 'Kathmandu Cultural Tour',
      region: 'Kathmandu Valley',
      difficulty: 'Easy',
      duration: '3 days',
      rating: 4.7,
      reviews: 312,
      price: 450,
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
      type: 'Cultural',
      badge: 'Cultural Heritage',
    },
    {
      id: 4,
      name: 'Chitwan Wildlife Safari',
      region: 'Chitwan',
      difficulty: 'Easy',
      duration: '4 days',
      rating: 4.9,
      reviews: 267,
      price: 600,
      image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=800',
      type: 'Wildlife',
      badge: 'Eco Adventure',
    },
    {
      id: 5,
      name: 'Langtang Valley Trek',
      region: 'Langtang',
      difficulty: 'Moderate',
      duration: '8 days',
      rating: 4.7,
      reviews: 156,
      price: 800,
      image: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?w=800',
      type: 'Trekking',
      badge: 'Scenic Beauty',
    },
    {
      id: 6,
      name: 'Yoga & Meditation Retreat',
      region: 'Pokhara',
      difficulty: 'Easy',
      duration: '7 days',
      rating: 4.8,
      reviews: 198,
      price: 750,
      image: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=800',
      type: 'Spiritual',
      badge: 'Wellness',
    },
    {
      id: 7,
      name: 'Manaslu Circuit Trek',
      region: 'Manaslu',
      difficulty: 'Advanced',
      duration: '16 days',
      rating: 4.9,
      reviews: 98,
      price: 1500,
      image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?w=800',
      type: 'Trekking',
      badge: 'Off the Beaten Path',
    },
    {
      id: 8,
      name: 'Upper Mustang Cultural Trek',
      region: 'Mustang',
      difficulty: 'Moderate',
      duration: '10 days',
      rating: 4.9,
      reviews: 112,
      price: 1600,
      image: 'https://images.unsplash.com/photo-1618346136472-090de1934a23?w=800',
      type: 'Cultural',
      badge: 'Hidden Kingdom',
    },
    {
      id: 9,
      name: 'Gokyo Lake Trek',
      region: 'Everest',
      difficulty: 'Intermediate',
      duration: '12 days',
      rating: 4.8,
      reviews: 145,
      price: 1400,
      image: 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800',
      type: 'Trekking',
      badge: 'Stunning Views',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920"
            alt="Nepal Experiences"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative h-full flex items-center justify-center text-center text-white px-4">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">All Experiences</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Discover the perfect adventure tailored to your interests and skill level
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4 overflow-x-auto">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-900">Filters:</span>
            </div>

            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Regions</option>
              <option value="Everest">Everest</option>
              <option value="Annapurna">Annapurna</option>
              <option value="Langtang">Langtang</option>
              <option value="Manaslu">Manaslu</option>
              <option value="Mustang">Mustang</option>
              <option value="Kathmandu Valley">Kathmandu Valley</option>
              <option value="Pokhara">Pokhara</option>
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
            </select>

            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Durations</option>
              <option value="short">1-5 days</option>
              <option value="medium">6-10 days</option>
              <option value="long">11-15 days</option>
              <option value="extended">16+ days</option>
            </select>
          </div>
        </div>
      </div>

      {/* Experiences Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600">{experiences.length} experiences available</p>
          <select className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>Sort by: Popularity</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
            <option>Duration</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
            >
              <div className="relative h-64">
                <img
                  src={exp.image}
                  alt={exp.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {exp.badge}
                </div>
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                  <Heart className="w-5 h-5 text-gray-700" />
                </button>
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
                  {exp.type}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <MapPin className="w-4 h-4" />
                  {exp.region}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{exp.name}</h3>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{exp.rating}</span>
                    <span className="text-gray-500 text-sm">({exp.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    {exp.duration}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div>
                    <span className="text-sm text-gray-600">From</span>
                    <div className="text-2xl font-bold text-gray-900">${exp.price}</div>
                  </div>
                  <Link
                    href={`/experiences/${exp.id}`}
                    className="px-6 py-2 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
