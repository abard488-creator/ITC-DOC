import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Settings,
  HelpCircle,
  Menu,
  Sun,
  Moon,
  Type,
  Printer,
  ShieldCheck,
  Lock,
  Unlock,
  Eye
} from 'lucide-react';
import { GlobalSearch } from '../components/GlobalSearch/GlobalSearch';
import { ContextPanel } from '../components/ContextPanel/ContextPanel';
import { cn } from '../utils/cn';
import * as Tooltip from '@radix-ui/react-tooltip';

export const MainLayout = ({ children, isFinalized, onToggleLock }) => {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState('base');

  const toggleHighContrast = () => {
    setIsHighContrast(!isHighContrast);
    document.documentElement.classList.toggle('high-contrast');
  };

  return (
    <Tooltip.Provider>
      <div className={cn(
        "min-h-screen bg-background text-foreground transition-all duration-200",
        fontSize === 'large' ? "text-lg" : "text-base"
      )}>
        {/* Top Navigation */}
        <header className="fixed top-0 left-0 right-0 h-16 border-b bg-background/80 backdrop-blur-md z-50 flex items-center px-4 justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className="flex items-center gap-2 font-bold text-xl tracking-tight pr-4 border-r">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded flex items-center justify-center">D</div>
              <span className="hidden md:inline">GovDMS</span>
            </div>
            <div className="hidden lg:flex flex-col ml-2 leading-none">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Tenant</span>
              <span className="text-sm font-semibold">Dept. of Infrastructure</span>
            </div>
            <div className="max-w-md w-full ml-4">
              <GlobalSearch disabled={isFinalized} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Accessibility Toggles */}
            <div className="flex items-center bg-muted p-1 rounded-lg mr-4">
              <button
                onClick={toggleHighContrast}
                className={cn("p-1.5 rounded-md hover:bg-background", isHighContrast && "bg-background shadow-sm")}
                title="Toggle High Contrast"
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                onClick={() => setFontSize(fontSize === 'base' ? 'large' : 'base')}
                className={cn("p-1.5 rounded-md hover:bg-background", fontSize === 'large' && "bg-background shadow-sm")}
                title="Increase Font Size"
              >
                <Type className="w-4 h-4" />
              </button>
              <button
                className="p-1.5 rounded-md hover:bg-background"
                title="Print Mode"
                onClick={() => window.print()}
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>

            {/* Lock Status */}
            {isFinalized ? (
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-red-100 text-red-700 rounded-full text-xs font-bold animate-pulse">
                    <Lock className="w-3.5 h-3.5" />
                    FINALIZED
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content className="bg-popover text-popover-foreground p-2 rounded border shadow-md text-xs" sideOffset={5}>
                    Finalized by Admin on Oct 15, 2023
                    <Tooltip.Arrow className="fill-popover" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                <Unlock className="w-3.5 h-3.5" />
                EDITABLE
              </div>
            )}

            <button
              onClick={onToggleLock}
              className="ml-2 text-xs text-muted-foreground hover:text-primary underline"
            >
              {isFinalized ? "Unlock (Admin)" : "Finalize"}
            </button>
          </div>
        </header>

        {/* Sidebar */}
        <aside className="fixed left-0 top-16 bottom-0 w-64 border-r bg-muted/20 hidden md:block">
          <nav className="p-4 space-y-1">
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active />
            <SidebarItem icon={FileText} label="Proposals" />
            <SidebarItem icon={ShieldCheck} label="Compliance" />
            <div className="pt-4 pb-2 px-3 text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Support</div>
            <SidebarItem icon={Settings} label="Settings" />
            <SidebarItem icon={HelpCircle} label="Help Center" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className={cn(
          "pt-16 pb-12 transition-all duration-300",
          "md:pl-64 lg:pr-80",
          isFinalized && "opacity-90 grayscale-[0.2]"
        )}>
          <div className="max-w-5xl mx-auto p-6 lg:p-10">
            {children}
          </div>
        </main>

        {/* Context Panel */}
        <ContextPanel />
      </div>
    </Tooltip.Provider>
  );
};

// eslint-disable-next-line no-unused-vars
const SidebarItem = ({ icon: SidebarIcon, label, active }) => (
  <a href="#" className={cn(
    "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
    active ? "bg-primary text-primary-foreground" : "hover:bg-muted text-muted-foreground"
  )}>
    <SidebarIcon className="w-4 h-4" />
    {label}
  </a>
);
