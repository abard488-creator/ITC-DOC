import React from 'react';
import {
  PlusCircle,
  UserPlus,
  Paperclip,
  History,
  FileCheck,
  MoreVertical
} from 'lucide-react';
import { cn } from '../../utils/cn';

const activities = [
  {
    id: 1,
    type: 'Create',
    content: 'Proposal Created',
    user: { name: 'Sarah Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    timestamp: 'Oct 12, 2023 10:30 AM',
    icon: PlusCircle,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    id: 2,
    type: 'Update',
    content: 'Allocated to User',
    user: { name: 'Sarah Wilson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
    target: 'Alice Johnson',
    timestamp: 'Oct 12, 2023 11:15 AM',
    icon: UserPlus,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    id: 3,
    type: 'Update',
    content: 'Annexure Added',
    details: 'Annexure A_v1.pdf',
    user: { name: 'Alice Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
    timestamp: 'Oct 13, 2023 02:45 PM',
    icon: Paperclip,
    color: 'text-green-500',
    bg: 'bg-green-50',
  },
  {
    id: 4,
    type: 'Update',
    content: 'Version Updated',
    details: 'v1.2 → v1.3 (Draft)',
    user: { name: 'Alice Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
    timestamp: 'Oct 14, 2023 09:12 AM',
    icon: History,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    id: 5,
    type: 'Finalize',
    content: 'Final PDF Merged',
    user: { name: 'Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' },
    timestamp: 'Oct 15, 2023 04:00 PM',
    icon: FileCheck,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
];

export const ActivityTimeline = () => {
  return (
    <div className="flow-root">
      <ul role="list" className="-mb-8">
        {activities.map((activity, idx) => (
          <li key={activity.id}>
            <div className="relative pb-8">
              {idx !== activities.length - 1 ? (
                <span className="absolute left-5 top-5 -ml-px h-full w-0.5 bg-border" aria-hidden="true" />
              ) : null}
              <div className="relative flex items-start space-x-3">
                <div className="relative">
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full ring-8 ring-background",
                    activity.bg
                  )}>
                    <activity.icon className={cn("h-5 w-5", activity.color)} aria-hidden="true" />
                  </div>
                </div>
                <div className="min-w-0 flex-1 py-1.5">
                  <div className="text-sm text-muted-foreground">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground">{activity.content}</span>
                      <span className="text-xs whitespace-nowrap">{activity.timestamp}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <img src={activity.user.avatar} className="h-5 w-5 rounded-full" />
                      <span className="font-medium text-primary">{activity.user.name}</span>
                      {activity.target && (
                        <>
                          <span className="mx-1">allocated to</span>
                          <span className="font-medium text-primary">{activity.target}</span>
                        </>
                      )}
                    </div>
                    {activity.details && (
                      <div className="mt-2 text-xs bg-muted/50 p-2 rounded-md border border-dashed">
                        {activity.details}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
