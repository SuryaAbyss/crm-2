import { Building2, MapPin, Globe, Users, Star, Edit, Eye, Phone, Mail, ExternalLink, Calendar } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export function CompanyHeader() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 border-b border-gray-200">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start space-x-6">
            <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
              <AvatarImage src="/api/placeholder/80/80" alt="Josika - RCRM Assignment (UX)" />
              <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xl">
                JR
              </AvatarFallback>
            </Avatar>
            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-gray-900">Josika - RCRM Assignment (UX)</h1>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200 px-3 py-1">
                  <MapPin className="h-3 w-3 mr-1" />
                  Coimbatore
                </Badge>
                <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 px-3 py-1">
                  Active
                </Badge>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Globe className="h-4 w-4" />
                  <span>Technology Sector</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>500-1000 employees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>Premium Client</span>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-xs text-gray-500">
                <span>All (3)</span>
                <span className="mx-2">•</span>
                <span>Notes & Calls (0)</span>
                <span className="mx-2">•</span>
                <span>Tasks (0)</span>
                <span className="mx-2">•</span>
                <span>Meetings (0)</span>
                <span className="mx-2">•</span>
                <span>Files (2)</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" className="text-gray-600 border-gray-300 hover:bg-gray-50">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Phone className="h-4 w-4 mr-2" />
              Contact
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-6">
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-blue-600">24</div>
            <div className="text-sm text-gray-600">Active Jobs</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-green-600">156</div>
            <div className="text-sm text-gray-600">Total Placements</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-purple-600">$2.4M</div>
            <div className="text-sm text-gray-600">Revenue YTD</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
            <div className="text-2xl font-bold text-orange-600">92%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>

      {/* Company Details */}
      <div className="p-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Company Information</h3>
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Website</span>
              <a href="https://www.servicenow.com" className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
                www.servicenow.com
                <ExternalLink className="h-3 w-3 ml-1" />
              </a>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Industry</span>
              <span className="text-sm text-gray-900">Technology</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Company Size</span>
              <span className="text-sm text-gray-900">500-1000 employees</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Founded</span>
              <span className="text-sm text-gray-900">2003</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">LinkedIn Company ID</span>
              <span className="text-sm text-blue-600">servicenow</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Full Address</span>
              <span className="text-sm text-gray-900 text-right max-w-xs">
                Coimbatore, Tamil Nadu, India, 641001
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">State</span>
              <span className="text-sm text-gray-900">Tamil Nadu</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Country</span>
              <span className="text-sm text-gray-900">India</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Postal Code</span>
              <span className="text-sm text-gray-900">641001</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-sm text-gray-500 font-medium">Last Contact</span>
              <span className="text-sm text-gray-900">2 days ago</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-gray-900">Quick Actions</h4>
            <div className="flex space-x-3">
              <Button variant="outline" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                Log Call
              </Button>
              <Button variant="outline" size="sm">
                <Mail className="h-4 w-4 mr-2" />
                Send Email
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
              <Button variant="outline" size="sm">
                <Edit className="h-4 w-4 mr-2" />
                Add Note
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}