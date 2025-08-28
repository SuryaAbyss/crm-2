import { 
  Search, 
  Building2, 
  Users, 
  Briefcase, 
  Calendar, 
  BarChart3, 
  Settings, 
  Bell,
  Plus,
  ChevronDown,
  LayoutDashboard,
  Phone,
  Mail,
  FileText,
  Target,
  Zap
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function Sidebar() {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: false },
    { icon: Building2, label: 'Companies', active: true },
    { icon: Users, label: 'Contacts', active: false },
    { icon: Briefcase, label: 'Jobs', active: false },
    { icon: Phone, label: 'Calls', active: false },
    { icon: Mail, label: 'Emails', active: false },
    { icon: Calendar, label: 'Calendar', active: false },
    { icon: FileText, label: 'Reports', active: false },
    { icon: Target, label: 'Goals', active: false },
    { icon: BarChart3, label: 'Analytics', active: false },
    { icon: Zap, label: 'Automation', active: false },
  ];

  return (
    <div className="w-64 bg-[#2c5282] text-white flex flex-col h-screen border-r border-[#2a4365]">
      {/* Header */}
      <div className="p-6 border-b border-[#2a4365]">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center shadow-sm">
            <Building2 className="h-5 w-5 text-[#2c5282]" />
          </div>
          <div>
            <span className="font-semibold text-lg">RecruiterCRM</span>
            <div className="text-xs text-blue-200">Professional Edition</div>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-blue-200" />
          <Input 
            placeholder="Search companies, contacts..."
            className="bg-[#2a4365] border-[#1e3a5f] text-white placeholder:text-blue-200 pl-10 h-10 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
          />
        </div>
      </div>

      {/* Add Button */}
      <div className="px-6 py-4">
        <Button className="w-full bg-green-600 hover:bg-green-700 text-white h-10 font-medium shadow-sm">
          <Plus className="h-4 w-4 mr-2" />
          Quick Add
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2">
        <div className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                  item.active 
                    ? 'bg-blue-600 text-white shadow-sm ring-1 ring-blue-500' 
                    : 'text-blue-100 hover:text-white hover:bg-[#2a4365] hover:shadow-sm'
                }`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-[#2a4365] bg-[#1e3a5f]">
        <div className="flex items-center space-x-3 mb-4">
          <Avatar className="h-10 w-10 ring-2 ring-blue-400">
            <AvatarImage src="/api/placeholder/40/40" />
            <AvatarFallback className="bg-blue-500 text-white">JM</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Josika Murphy</p>
            <p className="text-xs text-blue-200 truncate">Administrator</p>
          </div>
          <ChevronDown className="h-4 w-4 text-blue-200" />
        </div>
        
        <div className="flex space-x-2">
          <Button variant="ghost" size="sm" className="flex-1 text-blue-200 hover:text-white hover:bg-[#2a4365] h-8">
            <Bell className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 text-blue-200 hover:text-white hover:bg-[#2a4365] h-8">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}