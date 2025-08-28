import { Users, Plus, Search, Filter, UserPlus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function ContactsTab() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header with actions */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Contact Hotlists</h2>
            <p className="text-sm text-gray-600 mt-1">Organize and manage contact groups for targeted outreach</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Create Hotlist
          </Button>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search hotlists by name or description..."
              className="pl-10 h-10"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Empty State */}
      <div className="p-12">
        <div className="flex flex-col items-center justify-center text-center space-y-6 py-12">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
                <Users className="h-12 w-12 text-blue-600" />
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
              <UserPlus className="h-4 w-4 text-white" />
            </div>
          </div>
          
          <div className="space-y-3 max-w-md">
            <h3 className="text-xl font-semibold text-gray-900">No Contact Hotlists</h3>
            <p className="text-gray-600 leading-relaxed">
              Create targeted contact lists to organize your outreach efforts. Group contacts by role, department, 
              or engagement level for more effective communication.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 shadow-lg hover:shadow-xl transition-all">
              <Plus className="h-5 w-5 mr-2" />
              Create Your First Hotlist
            </Button>
            <Button variant="outline" className="px-8 py-3">
              <Users className="h-4 w-4 mr-2" />
              Import Contacts
            </Button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              📋 <strong>Suggestion:</strong> Start by creating hotlists for different departments or seniority levels to organize your contacts better.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}