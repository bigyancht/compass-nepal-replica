'use client';

import { motion } from 'framer-motion';
import { Helicopter, Hospital, FileCheck, AlertTriangle, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

interface EmergencyCard {
  id: string;
  title: string;
  color: string;
  icon: any;
  interactive: boolean;
}

const emergencyCards: EmergencyCard[] = [
  {
    id: 'heli',
    title: 'Heli Rescue Protocol',
    color: 'red',
    icon: Helicopter,
    interactive: true,
  },
  {
    id: 'hospitals',
    title: 'Accredited Trekker Clinics',
    color: 'blue',
    icon: Hospital,
    interactive: true,
  },
  {
    id: 'insurance',
    title: 'Policy Verification Tool',
    color: 'green',
    icon: FileCheck,
    interactive: true,
  },
  {
    id: 'emergency',
    title: 'Emergency Contacts',
    color: 'orange',
    icon: Phone,
    interactive: true,
  },
];

export default function EmergencyBento() {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const colorClasses = {
    red: {
      bg: 'bg-red-50',
      border: 'border-red-300',
      text: 'text-red-700',
      icon: 'bg-red-100 text-red-600',
      hover: 'hover:border-red-400',
    },
    blue: {
      bg: 'bg-blue-50',
      border: 'border-blue-300',
      text: 'text-blue-700',
      icon: 'bg-blue-100 text-blue-600',
      hover: 'hover:border-blue-400',
    },
    green: {
      bg: 'bg-green-50',
      border: 'border-green-300',
      text: 'text-green-700',
      icon: 'bg-green-100 text-green-600',
      hover: 'hover:border-green-400',
    },
    orange: {
      bg: 'bg-orange-50',
      border: 'border-orange-300',
      text: 'text-orange-700',
      icon: 'bg-orange-100 text-orange-600',
      hover: 'hover:border-orange-400',
    },
  };

  const renderCardContent = (id: string) => {
    switch (id) {
      case 'heli':
        return (
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Emergency Helicopter Rescue</h4>
                <p className="text-sm text-gray-700 mb-3">24/7 helicopter evacuation service for medical emergencies</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="font-mono font-bold">+977-9851178880</span>
              </div>
              <div className="bg-white rounded-lg p-3 border border-red-200">
                <p className="font-semibold mb-1">Coverage Areas:</p>
                <ul className="text-xs space-y-1 text-gray-600">
                  <li>• Everest Region (Up to 6000m)</li>
                  <li>• Annapurna Region (Up to 5500m)</li>
                  <li>• Langtang Region (Up to 5000m)</li>
                </ul>
              </div>
            </div>
            <button className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition-colors">
              Call Emergency Hotline
            </button>
          </div>
        );
      
      case 'hospitals':
        return (
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">Nearest Trekker Clinics</h4>
            {[
              { name: 'Himalayan Rescue Association', location: 'Pheriche, Everest', altitude: '4371m' },
              { name: 'CIWEC Clinic', location: 'Kathmandu', altitude: '1400m' },
              { name: 'Nepal International Clinic', location: 'Kathmandu', altitude: '1400m' },
            ].map((clinic, idx) => (
              <div key={idx} className="bg-white rounded-lg p-3 border border-blue-200">
                <div className="font-semibold text-sm">{clinic.name}</div>
                <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
                  <MapPin className="w-3 h-3" />
                  {clinic.location} ({clinic.altitude})
                </div>
              </div>
            ))}
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
              View on Map
            </button>
          </div>
        );
      
      case 'insurance':
        return (
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-900">Verify Your Insurance Coverage</h4>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Policy Number</label>
                <input 
                  type="text" 
                  placeholder="Enter policy number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Max Altitude Coverage</label>
                <input 
                  type="text" 
                  placeholder="e.g., 6000m"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-xs">
                <p className="font-semibold text-yellow-800 mb-1">⚠️ Required Coverage:</p>
                <ul className="text-yellow-700 space-y-1">
                  <li>• Helicopter evacuation up to $100,000</li>
                  <li>• Medical treatment abroad</li>
                  <li>• Altitude coverage matching your trek</li>
                </ul>
              </div>
            </div>
            <button className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors text-sm">
              Upload Policy Document
            </button>
          </div>
        );
      
      case 'emergency':
        return (
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900">Critical Emergency Numbers</h4>
            {[
              { label: 'Police (Nepal)', number: '100' },
              { label: 'Ambulance', number: '102' },
              { label: 'Fire Service', number: '101' },
              { label: 'Tourist Police', number: '+977-1-4247041' },
              { label: 'Your Embassy', number: 'Add your embassy contact' },
            ].map((contact, idx) => (
              <div key={idx} className="bg-white rounded-lg p-3 border border-orange-200 flex items-center justify-between">
                <span className="text-sm font-medium">{contact.label}</span>
                <span className="font-mono font-bold text-sm">{contact.number}</span>
              </div>
            ))}
            <button className="w-full bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition-colors text-sm">
              Download as PDF
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {emergencyCards.map((card, index) => {
        const colors = colorClasses[card.color as keyof typeof colorClasses];
        const Icon = card.icon;
        const isSelected = selectedCard === card.id;

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`
              ${isSelected ? 'md:col-span-2' : ''}
            `}
          >
            <motion.button
              onClick={() => setSelectedCard(isSelected ? null : card.id)}
              className={`
                w-full text-left p-6 rounded-2xl border-2 transition-all
                ${colors.bg} ${colors.border} ${colors.hover}
                ${isSelected ? 'shadow-xl' : 'shadow-md hover:shadow-lg'}
              `}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`p-3 rounded-xl ${colors.icon}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {card.interactive && (
                    <span className="text-xs font-semibold bg-white px-2 py-1 rounded-full">
                      {isSelected ? 'Close' : 'Click to expand'}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className={`font-bold text-lg ${colors.text}`}>{card.title}</h3>
                </div>

                {isSelected && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-4 border-t border-gray-200"
                  >
                    {renderCardContent(card.id)}
                  </motion.div>
                )}
              </div>
            </motion.button>
          </motion.div>
        );
      })}
    </div>
  );
}
