import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  Info,
  AlertCircle,
  CheckCircle2,
  User,
  ExternalLink
} from 'lucide-react';
import { cn } from '../../utils/cn';
import * as ScrollArea from '@radix-ui/react-scroll-area';

const stepper = [
  { name: 'Drafting', status: 'complete' },
  { name: 'Internal Review', status: 'current' },
  { name: 'Legal Review', status: 'upcoming' },
  { name: 'Finalization', status: 'upcoming' },
];

export const ContextPanel = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div
      className={cn(
        "fixed right-0 top-16 bottom-0 border-l bg-background transition-all duration-300 z-40 hidden lg:block",
        isCollapsed ? "w-12" : "w-80"
      )}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-3 top-4 w-6 h-6 bg-background border rounded-full flex items-center justify-center shadow-sm hover:bg-accent"
      >
        {isCollapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>

      {isCollapsed ? (
        <div className="flex flex-col items-center py-8 gap-6">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <Info className="w-5 h-5" />
          </div>
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
            <AlertCircle className="w-5 h-5" />
          </div>
        </div>
      ) : (
        <ScrollArea.Root className="w-full h-full overflow-hidden">
          <ScrollArea.Viewport className="w-full h-full">
            <div className="p-6 space-y-8">
              {/* Proposal Summary */}
              <section className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Proposal Summary</h3>
                <div className="p-4 rounded-lg bg-muted/50 border space-y-2">
                  <div className="text-sm font-semibold">Q4 Strategic Growth Plan</div>
                  <div className="text-xs text-muted-foreground line-clamp-3">
                    A comprehensive proposal detailing the expansion into international markets and the required budget allocations for FY2024.
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 uppercase">Gov-Contract</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 uppercase">Active</span>
                  </div>
                </div>
              </section>

              {/* Workflow Stepper */}
              <section className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Workflow Progress</h3>
                <div className="space-y-4">
                  {stepper.map((step, idx) => (
                    <div key={step.name} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={cn(
                          "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border",
                          step.status === 'complete' && "bg-green-100 border-green-200 text-green-700",
                          step.status === 'current' && "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200",
                          step.status === 'upcoming' && "bg-background border-muted text-muted-foreground"
                        )}>
                          {step.status === 'complete' ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </div>
                        {idx !== stepper.length - 1 && (
                          <div className={cn("w-px h-8 my-1", step.status === 'complete' ? "bg-green-200" : "bg-muted")} />
                        )}
                      </div>
                      <div className="pt-0.5">
                        <div className={cn(
                          "text-xs font-semibold",
                          step.status === 'current' ? "text-primary" : "text-muted-foreground"
                        )}>
                          {step.name}
                        </div>
                        {step.status === 'current' && (
                          <div className="text-[10px] text-muted-foreground mt-0.5">Started 2 days ago</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Assigned User */}
              <section className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Assigned User</h3>
                <div className="flex items-center gap-3 p-3 rounded-lg border">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alice"
                    className="w-10 h-10 rounded-full border bg-muted"
                  />
                  <div>
                    <div className="text-sm font-semibold">Alice Johnson</div>
                    <div className="text-xs text-muted-foreground">Senior Document Analyst</div>
                  </div>
                </div>
              </section>

              {/* Missing / Blocked Items */}
              <section className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground text-orange-600 flex items-center gap-1.5">
                  <AlertCircle className="w-3 h-3" />
                  Action Required
                </h3>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg border border-orange-200 bg-orange-50 text-xs">
                    <div className="font-semibold text-orange-800">Missing Cover Letter</div>
                    <div className="text-orange-700/80 mt-1">Required for legal review stage.</div>
                  </div>
                  <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-xs">
                    <div className="font-semibold text-red-800">Outdated Index</div>
                    <div className="text-red-700/80 mt-1">Annexure additions require index regeneration.</div>
                  </div>
                </div>
              </section>
            </div>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar className="flex select-none touch-none p-0.5 bg-muted/30 transition-colors w-1.5" orientation="vertical">
            <ScrollArea.Thumb className="flex-1 bg-muted rounded-[10px] relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px] before:min-h-[44px]" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      )}
    </div>
  );
};
