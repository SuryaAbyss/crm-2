import { Briefcase, Plus, Search, Filter, ArrowUpDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function JobsTab() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header with actions */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Job Openings</h2>
            <p className="text-sm text-gray-600 mt-1">Manage and track all job postings for this company</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700 text-white shadow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Add New Job
          </Button>
        </div>
        
        {/* Search and filters */}
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search jobs by title, department, or location..."
              className="pl-10 h-10"
            />
          </div>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="h-4 w-4 mr-2" />
            Sort
          </Button>
        </div>
      </div>

      {/* Empty State */}
      <div className="p-12">
        <div className="flex flex-col items-center justify-center text-center space-y-6 py-12">
          {/* Enhanced Empty State Icon */}
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-green-50 to-emerald-50 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
                <Briefcase className="h-12 w-12 text-green-600" />
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Plus className="h-4 w-4 text-white" />
            </div>
          </div>
          
          {/* Enhanced Empty State Text */}
          <div className="space-y-3 max-w-md">
            <h3 className="text-xl font-semibold text-gray-900">No Job Openings Yet</h3>
            <p className="text-gray-600 leading-relaxed">
              Start building your talent pipeline by adding job openings for <strong>Josika - RCRM Assignment (UX)</strong>. 
              Track applications, manage candidates, and streamline your hiring process.
            </p>
          </div>
          
          {/* Enhanced Action Button */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 shadow-lg hover:shadow-xl transition-all">
              <Plus className="h-5 w-5 mr-2" />
              Create First Job Opening
            </Button>
            <Button variant="outline" className="px-8 py-3">
              <Search className="h-4 w-4 mr-2" />
              Browse Templates
            </Button>
          </div>

          {/* Additional help text */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              💡 <strong>Pro tip:</strong> Add job openings to start tracking candidates and manage your recruitment pipeline effectively.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}