import { FileText, Plus, Search, Filter, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function ActivitiesTab() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {/* Header with actions */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Related Deals</h2>
            <p className="text-sm text-gray-600 mt-1">Track business opportunities and deal progress with this company</p>
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Deal
          </Button>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search deals by name, value, or stage..."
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
            <div className="w-32 h-32 bg-gradient-to-br from-purple-50 to-violet-50 rounded-full flex items-center justify-center shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-violet-100 rounded-full flex items-center justify-center">
                <FileText className="h-12 w-12 text-purple-600" />
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
              <TrendingUp className="h-4 w-4 text-white" />
            </div>
          </div>
          
          <div className="space-y-3 max-w-md">
            <h3 className="text-xl font-semibold text-gray-900">No Active Deals</h3>
            <p className="text-gray-600 leading-relaxed">
              Start tracking business opportunities with this company. Monitor deal progress, 
              manage proposals, and forecast revenue from your recruitment partnerships.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 shadow-lg hover:shadow-xl transition-all">
              <Plus className="h-5 w-5 mr-2" />
              Create New Deal
            </Button>
            <Button variant="outline" className="px-8 py-3">
              <TrendingUp className="h-4 w-4 mr-2" />
              View Pipeline
            </Button>
          </div>

          <div className="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-sm text-purple-800">
              💼 <strong>Business tip:</strong> Track deals to measure your recruitment ROI and identify the most valuable client relationships.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}