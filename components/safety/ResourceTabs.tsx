'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mountain, Backpack, FileText, Heart, Check } from 'lucide-react';

interface Tab {
  id: string;
  label: string;
  icon: any;
  content: React.ReactNode;
}

const gearChecklist = [
  { category: 'Clothing', items: ['Base layers (wool/synthetic)', 'Insulated jacket', 'Waterproof shell', 'Trekking pants', 'Warm hat & gloves'] },
  { category: 'Footwear', items: ['Trekking boots (broken in)', 'Camp shoes', 'Wool socks (3-4 pairs)'] },
  { category: 'Equipment', items: ['Sleeping bag (-15°C rated)', 'Trekking poles', 'Headlamp + batteries', 'Water bottles/bladder', 'Sunglasses (UV protection)'] },
  { category: 'Personal', items: ['First aid kit', 'Sunscreen (SPF 50+)', 'Lip balm', 'Toiletries', 'Quick-dry towel'] },
];

function ResourceTabs() {
  const [activeTab, setActiveTab] = useState('altitude');

  const tabs: Tab[] = [
    {
      id: 'altitude',
      label: 'Altitude Safety',
      icon: Mountain,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Acute Mountain Sickness (AMS) Prevention</h3>
            <div className="prose prose-sm max-w-none">
              <p className="text-gray-700">AMS occurs when you ascend too quickly to high altitude. Follow these protocols:</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4">
              <h4 className="font-bold text-green-900 mb-3">✓ Do This</h4>
              <ul className="space-y-2 text-sm text-green-800">
                <li>• Ascend slowly (max 500m/day above 3000m)</li>
                <li>• Stay hydrated (3-4 liters/day)</li>
                <li>• "Climb high, sleep low"</li>
                <li>• Take rest days for acclimatization</li>
                <li>• Monitor O2 saturation daily</li>
              </ul>
            </div>

            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
              <h4 className="font-bold text-red-900 mb-3">✗ Avoid This</h4>
              <ul className="space-y-2 text-sm text-red-800">
                <li>• Ascending with AMS symptoms</li>
                <li>• Alcohol & sleeping pills</li>
                <li>• Overexertion on arrival</li>
                <li>• Ignoring warning signs</li>
                <li>• Sleeping at maximum altitude reached</li>
              </ul>
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <h4 className="font-bold text-blue-900 mb-3">AMS Symptom Severity Chart</h4>
            <div className="space-y-3">
              {[
                { level: 'Mild', symptoms: 'Headache, nausea, loss of appetite', action: 'Rest & monitor' },
                { level: 'Moderate', symptoms: 'Severe headache, vomiting, weakness', action: 'Stop ascent, consider descent' },
                { level: 'Severe', symptoms: 'Confusion, difficulty walking, breathlessness at rest', action: 'Immediate descent + emergency evacuation' },
              ].map((severity, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-semibold text-sm">{severity.level} AMS</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{severity.action}</span>
                  </div>
                  <p className="text-xs text-gray-600">{severity.symptoms}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'gear',
      label: 'Gear Checklist',
      icon: Backpack,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Essential Trekking Gear</h3>
            <p className="text-gray-600">Interactive checklist with shopping recommendations</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {gearChecklist.map((section, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-5">
                <h4 className="font-bold text-gray-900 mb-3">{section.category}</h4>
                <ul className="space-y-2">
                  {section.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-3">
                      <input 
                        type="checkbox" 
                        className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <div className="flex-1">
                        <span className="text-sm text-gray-700">{item}</span>
                        <a href="#" className="block text-xs text-blue-600 hover:underline mt-1">
                          Shop on Amazon →
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
            <h4 className="font-bold text-yellow-900 mb-2">💡 Pro Tip: Test Your Gear</h4>
            <p className="text-sm text-yellow-800">
              Never bring untested equipment. Do at least 2-3 day hikes with your full gear setup before your trek.
              Break in your boots over 50+ km of hiking.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'permits',
      label: 'Permit Guide',
      icon: FileText,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Required Permits & Documentation</h3>
          </div>

          <div className="space-y-4">
            {[
              { 
                name: 'TIMS Card',
                fullName: 'Trekkers Information Management System',
                cost: '$20 (Individual) / $10 (Group)',
                validity: 'Duration of trek',
                where: 'Nepal Tourism Board, Kathmandu or Pokhara',
                required: ['2 passport photos', 'Passport copy', 'Travel insurance proof'],
              },
              {
                name: 'National Park Permit',
                fullName: 'Conservation Area Entry Permit',
                cost: '$30 (varies by region)',
                validity: 'Single entry',
                where: 'Nepal Tourism Board or entry checkpoints',
                required: ['Passport copy', 'TIMS card'],
              },
            ].map((permit, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-200 rounded-xl p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-gray-900">{permit.name}</h4>
                    <p className="text-sm text-gray-600">{permit.fullName}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {permit.cost}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                  <div>
                    <span className="text-gray-500 block mb-1">Validity</span>
                    <span className="font-medium">{permit.validity}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block mb-1">Where to get</span>
                    <span className="font-medium">{permit.where}</span>
                  </div>
                </div>

                <div>
                  <span className="text-sm font-semibold text-gray-700 block mb-2">Required Documents:</span>
                  <div className="flex flex-wrap gap-2">
                    {permit.required.map((doc, docIdx) => (
                      <span key={docIdx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'health',
      label: 'Health',
      icon: Heart,
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Health Preparation & Vaccinations</h3>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-5">
            <h4 className="font-bold text-red-900 mb-3">Recommended Vaccinations</h4>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                { name: 'Hepatitis A', status: 'Required', timing: '2 weeks before' },
                { name: 'Typhoid', status: 'Required', timing: '2 weeks before' },
                { name: 'Tetanus', status: 'Recommended', timing: 'Up to date' },
                { name: 'Japanese Encephalitis', status: 'If rural areas', timing: '1 month before' },
              ].map((vax, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3 flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-sm">{vax.name}</div>
                    <div className="text-xs text-gray-600 mt-1">{vax.timing}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    vax.status === 'Required' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {vax.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-5">
            <h4 className="font-bold text-blue-900 mb-3">Water Purification Methods</h4>
            <div className="space-y-3">
              {[
                { method: 'Boiling', pros: 'Most effective, kills all pathogens', cons: 'Fuel required, time consuming' },
                { method: 'Iodine Tablets', pros: 'Lightweight, cheap', cons: 'Bad taste, not for pregnant women' },
                { method: 'Water Filter', pros: 'Quick, good taste', cons: 'Heavier, can freeze' },
                { method: 'UV Purifier', pros: 'Fast, effective', cons: 'Requires batteries, cloudy water reduces effectiveness' },
              ].map((option, idx) => (
                <div key={idx} className="bg-white rounded-lg p-3">
                  <div className="font-semibold text-sm mb-2">{option.method}</div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-green-600 font-semibold">✓ Pros:</span>
                      <p className="text-gray-600 mt-1">{option.pros}</p>
                    </div>
                    <div>
                      <span className="text-red-600 font-semibold">✗ Cons:</span>
                      <p className="text-gray-600 mt-1">{option.cons}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ];

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <div className="space-y-6">
      {/* Tab Buttons */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-3 rounded-xl font-semibold transition-all
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-lg p-8"
      >
        {activeTabData?.content}
      </motion.div>
    </div>
  );
}

export default ResourceTabs;
