import EmergencyBento from '@/components/safety/EmergencyBento';
import ResourceTabs from '@/components/safety/ResourceTabs';
import { Shield } from 'lucide-react';

export default function SafetyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Safety & Emergency Hub</h1>
          <p className="text-xl text-red-50 max-w-3xl mx-auto">
            Your comprehensive guide to safe trekking in Nepal. Access emergency protocols, health resources, and critical contact information.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
        {/* Emergency Cards */}
        <div>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Emergency Response</h2>
            <p className="text-gray-600">Quick access to critical emergency services and protocols</p>
          </div>
          <EmergencyBento />
        </div>

        {/* Resource Tabs */}
        <div>
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Knowledge Base</h2>
            <p className="text-gray-600">Essential information for safe and prepared trekking</p>
          </div>
          <ResourceTabs />
        </div>

        {/* Additional Safety Tips */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Golden Rules for Safe Trekking</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                number: '1',
                title: 'Never Trek Alone',
                description: 'Always trek with a guide or in a group. Solo trekking increases risk significantly.',
              },
              {
                number: '2',
                title: 'Listen to Your Body',
                description: 'If you feel unwell, stop and rest. Descend if symptoms persist or worsen.',
              },
              {
                number: '3',
                title: 'Stay Informed',
                description: 'Check weather forecasts daily and inform someone of your itinerary.',
              },
            ].map((rule, idx) => (
              <div key={idx} className="relative pl-12">
                <div className="absolute left-0 top-0 w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">
                  {rule.number}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{rule.title}</h4>
                <p className="text-sm text-gray-600">{rule.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
