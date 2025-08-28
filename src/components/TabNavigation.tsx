import { Briefcase, Users, FileText, Mail, UserCheck, Building } from 'lucide-react';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: 'jobs', label: 'Jobs', icon: Briefcase, count: 3 },
    { id: 'contacts', label: 'Hotlists', icon: Users, count: 0 },
    { id: 'activities', label: 'Related Deals', icon: FileText, count: 0 },
    { id: 'emails', label: 'Related Emails', icon: Mail, count: 0 },
    { id: 'candidates', label: 'Candidates Placed', icon: UserCheck, count: 0 },
    { id: 'candidates-employed', label: 'Candidates Employed', icon: Building, count: 0 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="flex border-b border-gray-200">
        {tabs.map((tab, index) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-4 transition-all duration-200 relative group ${
                activeTab === tab.id
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600 font-medium'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-medium'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm">{tab.label}</span>
              {tab.count > 0 && (
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600 group-hover:bg-gray-300'
                }`}>
                  {tab.count}
                </span>
              )}
              {index < tabs.length - 1 && (
                <div className="absolute right-0 top-4 bottom-4 w-px bg-gray-200" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}