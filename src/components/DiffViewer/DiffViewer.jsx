import React, { useState } from 'react';
import { Columns, List, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

const oldContent = [
  { id: 1, text: "The purpose of this document is to outline the financial strategy for the upcoming fiscal year.", type: "unchanged" },
  { id: 2, text: "We aim to increase our market share by 5% through targeted advertising.", type: "removed" },
  { id: 3, text: "The total budget allocated for marketing is $1,000,000.", type: "modified" },
  { id: 4, text: "Contact the legal department for further clarification on these terms.", type: "unchanged" },
];

const newContent = [
  { id: 1, text: "The purpose of this document is to outline the financial strategy for the upcoming fiscal year.", type: "unchanged" },
  { id: 5, text: "We aim to increase our market share by 12% through digital transformation initiatives.", type: "added" },
  { id: 3, text: "The total budget allocated for marketing and growth is $1,500,000.", type: "modified" },
  { id: 4, text: "Contact the legal department for further clarification on these terms.", type: "unchanged" },
  { id: 6, text: "Additional annexures are required for international operations.", type: "added" },
];

export const DiffViewer = () => {
  const [viewMode, setViewMode] = useState('side-by-side');

  return (
    <div className="space-y-4 border rounded-xl overflow-hidden bg-background shadow-sm">
      <div className="flex items-center justify-between p-4 border-b bg-muted/20">
        <div className="flex items-center gap-4">
          <h3 className="font-semibold">Version Comparison</h3>
          <div className="flex bg-muted p-1 rounded-md">
            <button
              onClick={() => setViewMode('side-by-side')}
              className={cn("p-1.5 rounded-md transition-all", viewMode === 'side-by-side' ? "bg-background shadow-sm" : "hover:bg-background/50")}
            >
              <Columns className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('inline')}
              className={cn("p-1.5 rounded-md transition-all", viewMode === 'inline' ? "bg-background shadow-sm" : "hover:bg-background/50")}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">Comparing v1.2 with v1.3</span>
        </div>
      </div>

      <div className="p-4">
        {viewMode === 'side-by-side' ? (
          <div className="grid grid-cols-2 gap-px bg-border border rounded overflow-hidden text-sm">
            <div className="bg-background">
              <div className="p-2 border-b bg-muted/50 text-[10px] font-bold uppercase text-muted-foreground flex justify-between">
                <span>Version 1.2 (Previous)</span>
              </div>
              <div className="divide-y">
                {oldContent.map(line => (
                  <div key={line.id} className={cn(
                    "p-4 min-h-[4.5rem] relative",
                    line.type === 'removed' && "bg-red-50/50 text-red-700 line-through decoration-red-200",
                    line.type === 'modified' && "bg-yellow-50/50 text-yellow-700"
                  )}>
                    {line.type === 'removed' && <span className="absolute top-1 right-1 px-1 bg-red-100 text-[9px] font-bold text-red-600 rounded">REMOVED</span>}
                    {line.text}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-background">
              <div className="p-2 border-b bg-muted/50 text-[10px] font-bold uppercase text-muted-foreground">Version 1.3 (Current)</div>
              <div className="divide-y">
                {newContent.map(line => (
                  <div key={line.id} className={cn(
                    "p-4 min-h-[4.5rem] relative",
                    line.type === 'added' && "bg-green-50/50 text-green-800 font-medium",
                    line.type === 'modified' && "bg-yellow-50/50 text-yellow-800 font-medium"
                  )}>
                    {line.type === 'added' && <span className="absolute top-1 right-1 px-1 bg-green-100 text-[9px] font-bold text-green-600 rounded uppercase">New</span>}
                    {line.type === 'modified' && <span className="absolute top-1 right-1 px-1 bg-yellow-100 text-[9px] font-bold text-yellow-600 rounded uppercase">Revised</span>}
                    {line.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="border rounded overflow-hidden text-sm divide-y">
            <div className="p-4 bg-red-50/30 text-red-700 flex items-start gap-3">
              <span className="shrink-0 px-2 py-0.5 bg-red-100 text-[10px] font-bold rounded mt-0.5">REMOVED</span>
              <p className="line-through decoration-red-300 italic">We aim to increase our market share by 5% through targeted advertising.</p>
            </div>
            <div className="p-4 bg-green-50/30 text-green-800 flex items-start gap-3">
              <span className="shrink-0 px-2 py-0.5 bg-green-100 text-[10px] font-bold rounded mt-0.5">ADDED</span>
              <p className="font-medium">We aim to increase our market share by 12% through digital transformation initiatives.</p>
            </div>
            <div className="p-4 bg-yellow-50/30 text-yellow-800 flex items-start gap-3 border-l-4 border-l-yellow-400">
              <span className="shrink-0 px-2 py-0.5 bg-yellow-100 text-[10px] font-bold rounded mt-0.5">MODIFIED</span>
              <p className="font-medium underline decoration-yellow-300 decoration-2 underline-offset-4">The total budget allocated for marketing and growth is $1,500,000.</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4 p-4 bg-muted/10 border-t text-[11px]">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-green-500 rounded-sm" />
          <span>Added</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-red-500 rounded-sm" />
          <span>Removed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-yellow-400 rounded-sm" />
          <span>Modified</span>
        </div>
      </div>
    </div>
  );
};
