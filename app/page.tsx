'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Users, TrendingUp, Heart, Camera, Mountain as MountainIcon } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [weatherTab, setWeatherTab] = useState('everest');

  const popularTreks = [
    {
      id: 1,
      name: 'Everest Base Camp Trek',
      region: 'Everest Region',
      difficulty: 'Advanced',
      duration: '14 days',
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
      region: 'Annapurna Region',
      difficulty: 'Intermediate',
      duration: '14 days',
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
      region: 'Langtang Region',
      difficulty: 'Moderate',
      duration: '8 days',
      rating: 4.7,
      reviews: 156,
      price: 800,
      image: 'https://images.unsplash.com/photo-1589802829985-817e51171b92?w=800',
      badge: 'Trending',
      badgeColor: 'blue',
    },
    {
      id: 4,
      name: 'Manaslu Circuit Trek',
      region: 'Manaslu Region',
      difficulty: 'Advanced',
      duration: '16 days',
      rating: 4.9,
      reviews: 98,
      price: 1500,
      image: 'https://images.unsplash.com/photo-1571863533956-01c88e79957e?w=800',
      badge: 'Premium',
      badgeColor: 'purple',
    },
    {
      id: 5,
      name: 'Gokyo Lake Trek',
      region: 'Everest Region',
      difficulty: 'Intermediate',
      duration: '12 days',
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
      region: 'Mustang Region',
      difficulty: 'Moderate',
      duration: '10 days',
      rating: 4.9,
      reviews: 112,
      price: 1600,
      image: 'https://images.unsplash.com/photo-1618346136472-090de1934a23?w=800',
      badge: 'Cultural',
      badgeColor: 'yellow',
    },
  ];

  const experienceTypes = [
    {
      id: 1,
      title: 'Cultural Immersion',
      description: 'Experience Nepal\'s rich heritage through monastery visits, local festivals, and authentic village stays.',
      image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
      icon: '🏛️',
    },
    {
      id: 2,
      title: 'Mountain Expeditions',
      description: 'Challenge yourself with technical climbing and high-altitude mountaineering experiences.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      icon: '⛰️',
    },
    {
      id: 3,
      title: 'Spiritual Journeys',
      description: 'Find inner peace through meditation retreats, yoga sessions, and spiritual pilgrimages.',
      image: 'https://images.unsplash.com/photo-1588392382834-a891154bca4d?w=800',
      icon: '🙏',
    },
    {
      id: 4,
      title: 'Wildlife Safaris',
      description: 'Discover rare species like Bengal tigers, one-horned rhinos, and red pandas in national parks.',
      image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=800',
      icon: '🐘',
    },
  ];

  const guides = [
    {
      id: 1,
      name: 'Pasang Sherpa',
      role: 'Lead Mountain Guide',
      experience: '15+ years',
      rating: 4.9,
      reviews: 234,
      specialties: ['Everest', 'Technical Climbing'],
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: 2,
      name: 'Suman Tamang',
      role: 'Cultural Guide',
      experience: '12+ years',
      rating: 4.8,
      reviews: 189,
      specialties: ['Cultural Tours', 'Local Insights'],
      image: 'https://randomuser.me/api/portraits/men/44.jpg',
    },
    {
      id: 3,
      name: 'Mingma Dorji',
      role: 'Trekking Specialist',
      experience: '10+ years',
      rating: 4.9,
      reviews: 167,
      specialties: ['Annapurna', 'Manaslu'],
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
    },
    {
      id: 4,
      name: 'Pemba Gyalzen',
      role: 'Senior Guide',
      experience: '18+ years',
      rating: 5.0,
      reviews: 298,
      specialties: ['Expedition', 'Safety'],
      image: 'https://randomuser.me/api/portraits/men/68.jpg',
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      location: 'United States',
      rating: 5,
      text: 'The Everest Base Camp trek exceeded all expectations! Our guide was incredibly knowledgeable and made sure we were safe at all times. The scenery was breathtaking and the cultural experiences were authentic.',
      date: 'December 2025',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: 2,
      name: 'James Chen',
      location: 'Singapore',
      rating: 5,
      text: 'An unforgettable journey! The attention to detail and personalized service made this trip truly special. Highly recommend for anyone seeking adventure.',
      date: 'November 2025',
      avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    },
    {
      id: 3,
      name: 'Emma Thompson',
      location: 'United Kingdom',
      rating: 5,
      text: 'Absolutely incredible experience with very credible support crew. The cultural insights provided were invaluable and the landscapes were stunning beyond words.',
      date: 'October 2025',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    },
  ];

  const weatherData = {
    everest: { temp: -8, condition: 'Clear' },
    annapurna: { temp: 5, condition: 'Partly Cloudy' },
    langtang: { temp: 3, condition: 'Sunny' },
    other: { temp: 12, condition: 'Mild' },
  };

  const badgeColors = {
    red: 'bg-red-500',
    orange: 'bg-orange-500',
    blue: 'bg-blue-500',
    purple: 'bg-purple-500',
    cyan: 'bg-cyan-500',
    yellow: 'bg-yellow-500',
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920"
            alt="Nepal Mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
        </div>

        <div className="relative h-full flex items-center justify-center px-4">
          <div className="text-center text-white max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6"
            >
              Immerse in Ancient Culture
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl mb-8 text-gray-200"
            >
              Connect with Nepal's rich heritage through our expert-led<br />experiences
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link
                href="/experiences"
                className="px-8 py-4 bg-green-500 text-white rounded-full font-semibold text-lg hover:bg-green-600 transition-colors shadow-lg"
              >
                Explore Journeys
              </Link>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-colors border border-white/30">
                Weather Update
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Weather Section */}
      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Live Weather Conditions</h2>
            <p className="text-gray-600">Real-time weather for popular treks</p>
          </div>

          <div className="flex justify-center gap-2 mb-8">
            {['everest', 'annapurna', 'langtang', 'other'].map((tab) => (
              <button
                key={tab}
                onClick={() => setWeatherTab(tab)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  weatherTab === tab
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)} Base Camp
              </button>
            ))}
          </div>

          <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {weatherTab.charAt(0).toUpperCase() + weatherTab.slice(1)} Base<br />Camp
            </h3>
            <div className="text-6xl font-bold text-gray-900 mb-2">
              {weatherData[weatherTab as keyof typeof weatherData].temp}°C
            </div>
            <p className="text-gray-600">{weatherData[weatherTab as keyof typeof weatherData].condition}</p>
            <p className="text-xs text-gray-400 mt-4">Updated at 10:15 AM</p>
          </div>
        </div>
      </div>

      {/* Popular Treks */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Treks</h2>
            <p className="text-gray-600 text-lg">
              Discover Nepal's iconic routes, from beginner-friendly trails to expert-level base camps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularTreks.map((trek) => (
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
                  <div className={`absolute top-4 left-4 ${badgeColors[trek.badgeColor as keyof typeof badgeColors]} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                    {trek.badge}
                  </div>
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <Heart className="w-5 h-5 text-gray-700" />
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    {trek.region}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{trek.name}</h3>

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
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Experience Types */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Experience Types</h2>
            <p className="text-gray-600 text-lg">
              Choose your adventure and journey through Nepal's most sought-after high trails
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experienceTypes.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="text-4xl mb-3">{exp.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                  <p className="text-sm text-gray-200">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Guides Section */}
      <div className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Guides</h2>
            <p className="text-gray-600 text-lg">
              Connect with certified Sherpa and local guides with decades of experience and deep cultural knowledge on every journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide) => (
              <motion.div
                key={guide.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-80">
                  <img
                    src={guide.image}
                    alt={guide.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-bold mb-1">{guide.name}</h3>
                    <p className="text-sm text-gray-300 mb-2">{guide.role}</p>
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{guide.rating}</span>
                      <span className="text-gray-300 text-sm">({guide.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <TrendingUp className="w-4 h-4" />
                    {guide.experience} Experience
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {guide.specialties.map((specialty, idx) => (
                      <span key={idx} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-medium">
                        {specialty}
                      </span>
                    ))}
                  </div>
                  <button className="w-full px-4 py-2 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 transition-colors">
                    View Profile
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors">
              Meet All Guides
            </button>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Traveler Stories</h2>
            <p className="text-gray-600 text-lg">
              Real experiences from adventurers who explored Nepal with our expert guides
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-gray-700 mb-4">{testimonial.text}</p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{testimonial.date}</span>
                  <button className="text-green-600 hover:text-green-700 font-medium">
                    Read Full Story →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-8">
            <button className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600">
              ←
            </button>
            <button className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600">
              →
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
