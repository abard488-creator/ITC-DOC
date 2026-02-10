import React, { useState, useEffect } from 'react';
import { Search, FileText, Paperclip, Clock, X } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { cn } from '../../utils/cn';

const recentSearches = [
  'Q4 Budget Proposal',
  'Annexure A - Security Protocols',
  'Project Alpha Roadmap'
];

const mockResults = [
  { id: 1, title: 'Q4 Financial Proposal', type: 'Proposal', snippet: 'Financial plan for the last quarter of...' },
  { id: 2, title: 'Compliance Report 2023', type: 'File', snippet: 'Annual compliance and audit report...' },
  { id: 3, title: 'Annexure B: Data Privacy', type: 'Annexure', snippet: 'Detailed guidelines on data handling...' },
];

export const GlobalSearch = ({ disabled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (disabled) return;
    const handleKeyDown = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled]);

  return (
    <>
      <div
        className={cn(
          "relative flex items-center w-full max-w-sm",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        )}
        onClick={() => !disabled && setIsOpen(true)}
      >
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="w-4 h-4 text-muted-foreground" />
        </div>
        <input
          type="text"
          className={cn(
            "block w-full h-9 pl-10 pr-12 text-sm border rounded-md bg-muted/50 border-input focus:ring-1 focus:ring-ring outline-none transition-colors",
            !disabled && "hover:bg-muted"
          )}
          placeholder="Search..."
          readOnly
          disabled={disabled}
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <kbd className="hidden sm:flex h-5 select-none items-center gap-1 rounded border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
            <span className="text-xs">⌘</span>K
          </kbd>
        </div>
      </div>

      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-2xl bg-background rounded-xl shadow-2xl z-50 overflow-hidden border">
            <div className="flex items-center p-4 border-b">
              <Search className="w-5 h-5 text-muted-foreground mr-3" />
              <input
                autoFocus
                className="flex-1 bg-transparent border-none outline-none text-lg"
                placeholder="Search proposals, files, and annexures..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-muted rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {query.length === 0 ? (
                <div className="py-4">
                  <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Recent Searches
                  </h3>
                  {recentSearches.map((search) => (
                    <button
                      key={search}
                      className="w-full flex items-center px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                    >
                      <Clock className="w-4 h-4 mr-3 text-muted-foreground" />
                      {search}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="py-2">
                  <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Results
                  </h3>
                  {mockResults.map((result) => (
                    <button
                      key={result.id}
                      className="w-full flex items-start px-3 py-3 text-sm hover:bg-accent hover:text-accent-foreground rounded-md transition-colors text-left"
                    >
                      {result.type === 'Proposal' && <FileText className="w-5 h-5 mr-3 mt-0.5 text-blue-500" />}
                      {result.type === 'File' && <FileText className="w-5 h-5 mr-3 mt-0.5 text-gray-500" />}
                      {result.type === 'Annexure' && <Paperclip className="w-5 h-5 mr-3 mt-0.5 text-green-500" />}
                      <div>
                        <div className="font-medium">{result.title}</div>
                        <div className="text-xs text-muted-foreground line-clamp-1">{result.snippet}</div>
                      </div>
                      <div className="ml-auto text-[10px] bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                        {result.type}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="p-3 border-t bg-muted/30 flex items-center justify-between text-[11px] text-muted-foreground">
              <div className="flex gap-4">
                <span className="flex items-center gap-1">
                  <kbd className="border bg-background px-1 rounded">Enter</kbd> to select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="border bg-background px-1 rounded">↑↓</kbd> to navigate
                </span>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="border bg-background px-1 rounded">ESC</kbd> to close
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};
