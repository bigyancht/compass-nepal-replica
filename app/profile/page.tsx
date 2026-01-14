'use client';

import { motion } from 'framer-motion';
import { User, MapPin, FileText, TrendingUp, MessageSquare, Calendar, Upload, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function ProfilePage() {
  const [activeSection, setActiveSection] = useState('trips');

  const sections = [
    { id: 'trips', label: 'My Planned Trips', icon: MapPin },
    { id: 'documents', label: 'Document Vault', icon: FileText },
    { id: 'training', label: 'Training Progress', icon: TrendingUp },
    { id: 'community', label: 'Community Forum', icon: MessageSquare },
  ];

  const plannedTrips = [
    {
      id: 1,
      name: 'Everest Base Camp Trek',
      status: 'draft',
      date: 'March 2026',
      progress: 60,
    },
    {
      id: 2,
      name: 'Annapurna Circuit',
      status: 'confirmed',
      date: 'October 2026',
      progress: 100,
    },
  ];

  const documents = [
    { name: 'Passport', uploaded: true, expiryDate: '2028-05-15' },
    { name: 'Travel Insurance', uploaded: true, expiryDate: '2026-12-31' },
    { name: 'Visa', uploaded: false, expiryDate: null },
    { name: 'Emergency Contacts', uploaded: true, expiryDate: null },
  ];

  const trainingGoals = [
    { goal: '5km hike with 20kg pack', completed: true, date: '2026-01-10' },
    { goal: '10km hike with elevation', completed: true, date: '2026-01-12' },
    { goal: '15km hike above 2000m', completed: false, date: null },
    { goal: 'Altitude chamber test', completed: false, date: null },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <User className="w-12 h-12" />
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome Back, Trekker!</h1>
              <p className="text-blue-100">Manage your treks, documents, and training progress</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-4 space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all text-left
                      ${isActive 
                        ? 'bg-blue-600 text-white' 
                        : 'text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    {section.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* My Planned Trips */}
              {activeSection === 'trips' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">My Planned Trips</h2>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">
                      + New Trip
                    </button>
                  </div>

                  <div className="grid gap-4">
                    {plannedTrips.map((trip) => (
                      <div key={trip.id} className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{trip.name}</h3>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4" />
                                {trip.date}
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                trip.status === 'confirmed' 
                                  ? 'bg-green-100 text-green-700' 
                                  : 'bg-yellow-100 text-yellow-700'
                              }`}>
                                {trip.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Planning Progress</span>
                            <span className="font-semibold">{trip.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all" 
                              style={{ width: `${trip.progress}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex gap-3 mt-4">
                          <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-semibold hover:bg-blue-100">
                            View Details
                          </button>
                          <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200">
                            Edit Trip
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Document Vault */}
              {activeSection === 'documents' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-900">Document Vault</h2>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">
                      <Upload className="w-4 h-4 inline mr-2" />
                      Upload Document
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {documents.map((doc, idx) => (
                      <div key={idx} className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${doc.uploaded ? 'bg-green-100' : 'bg-gray-100'}`}>
                              <FileText className={`w-5 h-5 ${doc.uploaded ? 'text-green-600' : 'text-gray-400'}`} />
                            </div>
                            <div>
                              <h3 className="font-bold text-gray-900">{doc.name}</h3>
                              {doc.expiryDate && (
                                <p className="text-xs text-gray-600 mt-1">
                                  Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                                </p>
                              )}
                            </div>
                          </div>
                          {doc.uploaded && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                        </div>

                        {!doc.uploaded ? (
                          <button className="w-full px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-semibold hover:bg-blue-100 text-sm">
                            Upload Now
                          </button>
                        ) : (
                          <div className="flex gap-2">
                            <button className="flex-1 px-3 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm hover:bg-gray-100">
                              View
                            </button>
                            <button className="flex-1 px-3 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm hover:bg-gray-100">
                              Replace
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Training Progress */}
              {activeSection === 'training' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">Pre-Trek Training Progress</h2>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Training Goals</h3>
                    <div className="space-y-3">
                      {trainingGoals.map((goal, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            goal.completed ? 'bg-green-500' : 'bg-gray-300'
                          }`}>
                            {goal.completed && <CheckCircle className="w-4 h-4 text-white" />}
                          </div>
                          <div className="flex-1">
                            <div className={`font-semibold ${goal.completed ? 'text-gray-900' : 'text-gray-600'}`}>
                              {goal.goal}
                            </div>
                            {goal.date && (
                              <div className="text-xs text-gray-500 mt-1">
                                Completed: {new Date(goal.date).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                          {!goal.completed && (
                            <button className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700">
                              Mark Complete
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6">
                    <h3 className="font-bold text-blue-900 mb-3">Training Recommendations</h3>
                    <ul className="space-y-2 text-sm text-blue-800">
                      <li>• Aim for 3-4 cardio sessions per week (running, cycling, swimming)</li>
                      <li>• Include 2 strength training sessions focusing on legs and core</li>
                      <li>• Practice with a loaded backpack (15-20kg) on weekend hikes</li>
                      <li>• Build up to 6-8 hours of continuous hiking</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Community Forum */}
              {activeSection === 'community' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900">Trekker Community Forum</h2>

                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    <div className="text-center py-12">
                      <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Join the Conversation</h3>
                      <p className="text-gray-600 mb-6">
                        Connect with fellow trekkers, share experiences, and get advice from the community
                      </p>
                      <button className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700">
                        Access Forum
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
