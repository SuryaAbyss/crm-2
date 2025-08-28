import { Phone, Plus, Mail, Calendar, FileText, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';

export function ActionBar() {
  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Quick Actions</h3>
        <div className="flex space-x-2">
          <Button size="sm" className="space-x-2">
            <Phone className="h-4 w-4" />
            <span>Log Call</span>
          </Button>
          <Button size="sm" variant="outline" className="space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Job</span>
          </Button>
          <Button size="sm" variant="outline" className="space-x-2">
            <Mail className="h-4 w-4" />
            <span>Send Email</span>
          </Button>
          <Button size="sm" variant="outline" className="space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Schedule Meeting</span>
          </Button>
          <Button size="sm" variant="outline" className="space-x-2">
            <FileText className="h-4 w-4" />
            <span>Add Note</span>
          </Button>
          <Button size="sm" variant="outline" className="space-x-2">
            <MessageSquare className="h-4 w-4" />
            <span>Log Activity</span>
          </Button>
        </div>
      </div>
    </div>
  );
}