import React, { useState } from 'react';
import { Filter, Calendar, User, ChevronDown, X, RotateCcw } from 'lucide-react';
import * as Popover from '@radix-ui/react-popover';
import { cn } from '../../utils/cn';

const users = [
  { id: 1, name: 'Alice Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice' },
  { id: 2, name: 'Bob Smith', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
  { id: 3, name: 'Charlie Brown', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie' },
];

const statuses = ['Draft', 'In Review', 'Final'];

export const SmartFilters = ({ disabled }) => {
  const [activeFilters, setActiveFilters] = useState({
    status: [],
    user: null,
    dateRange: null,
  });

  const [isExpanded, setIsExpanded] = useState(true);

  const clearFilters = () => {
    setActiveFilters({ status: [], user: null, dateRange: null });
  };

  const removeFilter = (key, value) => {
    if (key === 'status') {
      setActiveFilters(prev => ({ ...prev, status: prev.status.filter(s => s !== value) }));
    } else {
      setActiveFilters(prev => ({ ...prev, [key]: null }));
    }
  };

  const toggleStatus = (status) => {
    setActiveFilters(prev => ({
      ...prev,
      status: prev.status.includes(status)
        ? prev.status.filter(s => s !== status)
        : [...prev.status, status]
    }));
  };

  const hasActiveFilters = activeFilters.status.length > 0 || activeFilters.user || activeFilters.dateRange;

  return (
    <div className="space-y-4 w-full">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-sm font-semibold hover:text-primary transition-colors"
        >
          <Filter className="w-4 h-4" />
          Smart Filters
          <ChevronDown className={cn("w-4 h-4 transition-transform", !isExpanded && "-rotate-90")} />
        </button>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/30 rounded-lg border">
          {/* Status Filter */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase text-muted-foreground">Status</label>
            <div className="flex flex-wrap gap-2">
              {statuses.map(status => (
                <button
                  key={status}
                  disabled={disabled}
                  onClick={() => toggleStatus(status)}
                  className={cn(
                    "px-3 py-1 text-xs rounded-full border transition-all",
                    activeFilters.status.includes(status)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background hover:border-primary/50",
                    disabled && "opacity-50 cursor-not-allowed hover:border-border"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* User Filter */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase text-muted-foreground">Allocated User</label>
            <div className="relative">
              <select
                disabled={disabled}
                className="w-full h-9 bg-background border rounded-md px-3 text-xs outline-none focus:ring-1 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed"
                value={activeFilters.user?.id || ''}
                onChange={(e) => {
                  const user = users.find(u => u.id === parseInt(e.target.value));
                  setActiveFilters(prev => ({ ...prev, user }));
                }}
              >
                <option value="">Select User...</option>
                {users.map(user => (
                  <option key={user.id} value={user.id}>{user.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Range */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase text-muted-foreground">Date Range</label>
            <Popover.Root>
              <Popover.Trigger asChild>
                <button
                  disabled={disabled}
                  className="flex items-center w-full h-9 bg-background border rounded-md px-3 text-xs text-muted-foreground hover:border-primary/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  {activeFilters.dateRange || 'Select date range...'}
                </button>
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content className="bg-popover text-popover-foreground p-3 rounded-xl border shadow-xl w-64 z-[100]" sideOffset={5}>
                  <div className="space-y-3">
                    <div className="text-xs font-bold uppercase text-muted-foreground px-1">Quick Select</div>
                    <div className="grid grid-cols-1 gap-1">
                      {['Last 7 Days', 'Last 30 Days', 'Last Quarter', 'This Year'].map(range => (
                        <button
                          key={range}
                          onClick={() => setActiveFilters(prev => ({ ...prev, dateRange: range }))}
                          className="text-left px-2 py-1.5 text-xs hover:bg-muted rounded-md transition-colors"
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>
                  <Popover.Arrow className="fill-popover" />
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
          </div>
        </div>
      )}

      {/* Active Chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {activeFilters.status.map(status => (
            <Chip key={status} label={status} onRemove={() => removeFilter('status', status)} />
          ))}
          {activeFilters.user && (
            <Chip
              label={activeFilters.user.name}
              icon={<img src={activeFilters.user.avatar} className="w-4 h-4 rounded-full" />}
              onRemove={() => removeFilter('user')}
            />
          )}
          {activeFilters.dateRange && (
            <Chip
              label={activeFilters.dateRange}
              icon={<Calendar className="w-3.5 h-3.5" />}
              onRemove={() => removeFilter('dateRange')}
            />
          )}
        </div>
      )}
    </div>
  );
};

const Chip = ({ label, icon, onRemove }) => (
  <div className="flex items-center gap-1.5 px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-xs border border-border animate-in fade-in zoom-in duration-200">
    {icon}
    <span>{label}</span>
    <button onClick={onRemove} className="hover:text-destructive">
      <X className="w-3 h-3" />
    </button>
  </div>
);
