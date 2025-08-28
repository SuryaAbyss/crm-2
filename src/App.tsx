import { useState } from 'react';
import { CompanyHeader } from './components/CompanyHeader';
import { TabNavigation } from './components/TabNavigation';
import { JobsTab } from './components/JobsTab';
import { ContactsTab } from './components/ContactsTab';
import { ActivitiesTab } from './components/ActivitiesTab';
import { Sidebar } from './components/Sidebar';

export default function App() {
  const [activeTab, setActiveTab] = useState('jobs');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'jobs':
        return <JobsTab />;
      case 'contacts':
        return <ContactsTab />;
      case 'activities':
        return <ActivitiesTab />;
      default:
        return <JobsTab />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navigation Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-gray-900">Company Profile</h1>
              <div className="text-sm text-gray-500">
                <span>Companies</span>
                <span className="mx-2">›</span>
                <span>Josika - RCRM Assignment (UX)</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="text-gray-500 hover:text-gray-700">
                <span className="text-sm">Last updated: 5 minutes ago</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-50">
          <div className="max-w-7xl mx-auto px-8 py-6">
            <div className="space-y-6">
              <CompanyHeader />
              <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
              <div className="pb-8">
                {renderTabContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}