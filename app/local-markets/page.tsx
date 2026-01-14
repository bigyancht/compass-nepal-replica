'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, ShoppingBag, Camera, Heart } from 'lucide-react';

export default function LocalMarkets() {
  const marketTours = [
    {
      id: 1,
      name: 'Asan Bazaar Heritage Walk',
      description: 'Navigate through Kathmandu\'s oldest and most vibrant traditional market',
      duration: 'Half day',
      price: 80,
      rating: 4.8,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
      highlights: ['Spice Market', 'Local Vendors', 'Street Food', 'Traditional Crafts'],
    },
    {
      id: 2,
      name: 'Thamel Night Market Experience',
      description: 'Explore the bustling night market with local shopping and street food',
      duration: '3 hours',
      price: 60,
      rating: 4.7,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=800',
      highlights: ['Night Shopping', 'Local Cuisine', 'Handicrafts', 'Cultural Shows'],
    },
    {
      id: 3,
      name: 'Patan Artisan Market Tour',
      description: 'Meet local artisans and watch traditional metalwork and woodcarving',
      duration: 'Full day',
      price: 120,
      rating: 4.9,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1582639590011-f5a8416d1101?w=800',
      highlights: ['Metalwork', 'Wood Carving', 'Pottery', 'Thangka Painting'],
    },
    {
      id: 4,
      name: 'Bhaktapur Pottery Square',
      description: 'Visit ancient pottery workshops and learn traditional techniques',
      duration: 'Half day',
      price: 90,
      rating: 4.8,
      reviews: 198,
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800',
      highlights: ['Pottery Making', 'Traditional Square', 'Local Artisans', 'Hands-on Workshop'],
    },
    {
      id: 5,
      name: 'Namche Bazaar Trek Market',
      description: 'Experience the legendary Sherpa market at 3,440m altitude',
      duration: '2 days',
      price: 450,
      rating: 4.9,
      reviews: 112,
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800',
      highlights: ['Mountain Market', 'Sherpa Culture', 'Trading Post', 'Local Goods'],
    },
    {
      id: 6,
      name: 'Pokhara Lakeside Market',
      description: 'Shop for local handicrafts with stunning lake and mountain views',
      duration: 'Half day',
      price: 70,
      rating: 4.6,
      reviews: 167,
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
      highlights: ['Lakeside Shopping', 'Mountain Views', 'Local Crafts', 'Tibetan Goods'],
    },
  ];

  const marketCategories = [
    {
      title: 'Traditional Spices & Herbs',
      description: 'Discover authentic Nepali spices, medicinal herbs, and tea varieties',
      icon: '🌿',
      image: 'https://images.unsplash.com/photo-1596040033229-a0b3b83a1a39?w=400',
    },
    {
      title: 'Handmade Textiles',
      description: 'Find beautiful pashminas, traditional clothing, and woven fabrics',
      icon: '🧵',
      image: 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400',
    },
    {
      title: 'Artisan Crafts',
      description: 'Unique pottery, metalwork, wood carvings, and handmade jewelry',
      icon: '🎨',
      image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400',
    },
    {
      title: 'Local Food Markets',
      description: 'Fresh produce, street food, and traditional Nepali delicacies',
      icon: '🍜',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920"
            alt="Nepal Local Markets"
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
              Local Markets & Artisan Crafts
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-gray-200"
            >
              Explore vibrant bazaars, meet local artisans, and discover<br />authentic Nepali treasures
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="#market-tours"
                className="px-8 py-4 bg-orange-500 text-white rounded-full font-semibold text-lg hover:bg-orange-600 transition-colors shadow-lg"
              >
                Explore Market Tours
              </Link>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-colors border border-white/30">
                <Camera className="inline w-5 h-5 mr-2" />
                Photo Gallery
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Market Categories */}
      <div className="bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What You'll Find</h2>
            <p className="text-gray-600 text-lg">
              From ancient bazaars to modern artisan workshops
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketCategories.map((category, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                  <p className="text-sm text-gray-200">{category.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Market Tours */}
      <div id="market-tours" className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Guided Market Tours</h2>
            <p className="text-gray-600 text-lg">
              Expert-led experiences to help you navigate and understand local markets
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketTours.map((tour) => (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64">
                  <img
                    src={tour.image}
                    alt={tour.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <Heart className="w-5 h-5 text-gray-700" />
                  </button>
                  <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <ShoppingBag className="w-4 h-4" />
                    Market Tour
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tour.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{tour.description}</p>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{tour.rating}</span>
                      <span className="text-gray-500 text-sm">({tour.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {tour.duration}
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="text-sm font-semibold text-gray-700 mb-2">Includes:</div>
                    <div className="flex flex-wrap gap-2">
                      {tour.highlights.slice(0, 3).map((highlight, idx) => (
                        <span key={idx} className="px-2 py-1 bg-orange-50 text-orange-700 rounded-full text-xs">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-sm text-gray-600">From</span>
                      <div className="text-2xl font-bold text-gray-900">${tour.price}</div>
                    </div>
                    <Link
                      href={`/experiences/${tour.id}`}
                      className="px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Market Shopping Tips</h2>
            <p className="text-gray-600 text-lg">Insider advice for the best market experience</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">✅ Do's</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Bargain politely and respectfully</li>
                <li>• Bring cash in small denominations</li>
                <li>• Ask before taking photos</li>
                <li>• Try local street food from busy stalls</li>
                <li>• Support local artisans directly</li>
              </ul>
            </div>

            <div className="bg-red-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-3">❌ Don'ts</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Don't expect fixed prices</li>
                <li>• Avoid shopping during peak tourist season rush</li>
                <li>• Don't buy antiques without proper documentation</li>
                <li>• Avoid touching religious items casually</li>
                <li>• Don't photograph people without permission</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Explore Nepal's Markets?</h2>
          <p className="text-xl text-orange-100 mb-8">
            Join our expert guides for an authentic market experience
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/trip-planner"
              className="px-8 py-4 bg-white text-orange-600 rounded-full font-semibold text-lg hover:shadow-xl transition-shadow"
            >
              Plan Your Market Tour
            </Link>
            <Link
              href="/experiences"
              className="px-8 py-4 bg-orange-500/20 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-orange-500/30 transition-colors border border-white/30"
            >
              View All Experiences
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
