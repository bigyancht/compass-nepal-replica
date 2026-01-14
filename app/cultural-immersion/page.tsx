'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Users, Calendar, Heart } from 'lucide-react';

export default function CulturalImmersion() {
  const culturalExperiences = [
    {
      id: 1,
      name: 'Kathmandu UNESCO Heritage Tour',
      description: 'Explore ancient temples, stupas, and palaces that tell Nepal\'s rich history',
      duration: '3 days',
      price: 450,
      rating: 4.9,
      reviews: 312,
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
      highlights: ['Pashupatinath Temple', 'Boudhanath Stupa', 'Durbar Square', 'Swayambhunath'],
    },
    {
      id: 2,
      name: 'Upper Mustang Cultural Trek',
      description: 'Journey through the forbidden kingdom with ancient monasteries and caves',
      duration: '10 days',
      price: 1600,
      rating: 4.9,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1618346136472-090de1934a23?w=800',
      highlights: ['Lo Manthang', 'Ancient Monasteries', 'Cave Exploration', 'Tibetan Culture'],
    },
    {
      id: 3,
      name: 'Newari Village Experience',
      description: 'Immerse yourself in traditional Newari culture with homestays and festivals',
      duration: '5 days',
      price: 650,
      rating: 4.8,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1548613053-22087dd8edb8?w=800',
      highlights: ['Village Homestay', 'Traditional Cooking', 'Local Festivals', 'Craft Workshops'],
    },
    {
      id: 4,
      name: 'Buddhist Monastery Retreat',
      description: 'Stay in authentic monasteries and learn meditation from Buddhist monks',
      duration: '7 days',
      price: 800,
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=800',
      highlights: ['Monastery Stay', 'Meditation Sessions', 'Buddhist Philosophy', 'Monk Teachings'],
    },
    {
      id: 5,
      name: 'Tharu Cultural Village Tour',
      description: 'Experience the unique Tharu culture in the Terai region',
      duration: '4 days',
      price: 550,
      rating: 4.6,
      reviews: 98,
      image: 'https://images.unsplash.com/photo-1604357209793-fca5dca89f97?w=800',
      highlights: ['Tharu Dance', 'Village Homestay', 'Traditional Cuisine', 'Craft Making'],
    },
    {
      id: 6,
      name: 'Sherpa Culture & Everest Villages',
      description: 'Explore Sherpa culture in the Khumbu region with monastery visits',
      duration: '8 days',
      price: 1200,
      rating: 4.8,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1570977773131-a8f0f24c699f?w=800',
      highlights: ['Tengboche Monastery', 'Sherpa Villages', 'Local Traditions', 'Mountain Culture'],
    },
  ];

  const culturalHighlights = [
    {
      title: 'Ancient Temples & Monasteries',
      description: 'Visit UNESCO World Heritage Sites and sacred Buddhist monasteries',
      icon: '🏛️',
    },
    {
      title: 'Traditional Festivals',
      description: 'Participate in colorful local festivals and religious ceremonies',
      icon: '🎉',
    },
    {
      title: 'Authentic Homestays',
      description: 'Live with local families and experience daily Nepali life',
      icon: '🏘️',
    },
    {
      title: 'Cultural Workshops',
      description: 'Learn traditional crafts, cooking, and artistic practices',
      icon: '🎨',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=1920"
            alt="Nepal Cultural Heritage"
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
              Cultural Immersion
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-gray-200"
            >
              Experience Nepal's rich heritage through monastery visits, local festivals,<br />and authentic village stays
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link
                href="/trip-planner"
                className="inline-block px-8 py-4 bg-green-500 text-white rounded-full font-semibold text-lg hover:bg-green-600 transition-colors shadow-lg"
              >
                Plan Your Cultural Journey
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Cultural Highlights */}
      <div className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Cultural Immersion?</h2>
            <p className="text-gray-600 text-lg">
              Authentic experiences that connect you with Nepal's living heritage
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {culturalHighlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 text-center"
              >
                <div className="text-5xl mb-4">{highlight.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{highlight.title}</h3>
                <p className="text-gray-600">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Cultural Experiences */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Cultural Experiences</h2>
            <p className="text-gray-600 text-lg">
              Carefully curated journeys to help you connect with Nepal's authentic culture
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {culturalExperiences.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64">
                  <img
                    src={exp.image}
                    alt={exp.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <Heart className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{exp.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{exp.description}</p>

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

                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">Highlights:</div>
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.slice(0, 3).map((highlight, idx) => (
                        <span key={idx} className="px-2 py-1 bg-green-50 text-green-700 rounded-full text-xs">
                          {highlight}
                        </span>
                      ))}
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
                      Explore
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Experience Authentic Nepal?</h2>
          <p className="text-xl text-green-100 mb-8">
            Let our expert guides create a personalized cultural journey for you
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/trip-planner"
              className="px-8 py-4 bg-white text-green-600 rounded-full font-semibold text-lg hover:shadow-xl transition-shadow"
            >
              Plan Your Journey
            </Link>
            <Link
              href="/experiences"
              className="px-8 py-4 bg-green-500/20 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-green-500/30 transition-colors border border-white/30"
            >
              View All Experiences
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
