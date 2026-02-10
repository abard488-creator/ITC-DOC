import React, { useState } from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { SmartFilters } from '../components/Filters/SmartFilters';
import { ValidationList } from '../components/ValidationBanners/ValidationBanners';
import { ActivityTimeline } from '../components/Timeline/ActivityTimeline';
import { DiffViewer } from '../components/DiffViewer/DiffViewer';
import * as Tabs from '@radix-ui/react-tabs';
import { cn } from '../utils/cn';
import { FileText, History, AlertTriangle, CheckCircle } from 'lucide-react';

export const Dashboard = () => {
  const [isFinalized, setIsFinalized] = useState(false);
  const [activeTab, setActiveTab] = useState('content');

  const handleFix = (targetId, tabValue) => {
    if (tabValue) setActiveTab(tabValue);

    // Use a small timeout to allow tab switch to occur before scrolling
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.add('ring-4', 'ring-offset-4', 'ring-primary', 'transition-all', 'duration-500');
        setTimeout(() => element.classList.remove('ring-4', 'ring-offset-4', 'ring-primary'), 2000);
      }
    }, 100);
  };

  return (
    <MainLayout
      isFinalized={isFinalized}
      onToggleLock={() => setIsFinalized(!isFinalized)}
    >
      <div className="space-y-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
              <span>Proposals</span>
              <span>/</span>
              <span>Strategic Growth Plan</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Q4 Strategic Growth Plan</h1>
          </div>
          <div className="flex gap-2">
            {!isFinalized && (
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-semibold hover:opacity-90 transition-opacity">
                Save Draft
              </button>
            )}
            <button className="px-4 py-2 border rounded-md text-sm font-semibold hover:bg-muted transition-colors">
              Export PDF
            </button>
          </div>
        </div>

        {/* Validation Section - only show if not finalized */}
        {!isFinalized && <ValidationList onFix={handleFix} />}

        {/* Filters Section */}
        <SmartFilters disabled={isFinalized} />

        {/* Content Tabs */}
        <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="w-full">
          <Tabs.List className="flex border-b mb-6">
            <TabTrigger value="content" icon={FileText} label="Document Content" />
            <TabTrigger value="diff" icon={History} label="Version Diff" />
            <TabTrigger value="activity" icon={History} label="Activity Log" />
          </Tabs.List>

          <Tabs.Content value="content" className="space-y-6 outline-none">
            <div className="bg-card border rounded-xl p-8 shadow-sm min-h-[400px]">
              <div id="cover-letter-input" className="mb-8 p-4 border-2 border-dashed border-muted rounded-lg text-center">
                <p className="text-sm text-muted-foreground">Cover letter will appear here once uploaded.</p>
              </div>

              <h2 className="text-xl font-bold mb-4">1. Executive Summary</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                This proposal outlines the strategic direction for the fourth quarter. We focus on expanding our footprint in the public sector while maintaining high standards of compliance and security.
              </p>

              <div id="document-index" className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Table of Contents</h3>
                <ul className="space-y-1 text-sm text-blue-600 underline">
                  <li>1. Executive Summary</li>
                  <li>2. Financial Projections</li>
                  <li>3. Compliance Roadmap</li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-4 border rounded-lg bg-muted/20">
                  <div className="text-xs font-bold uppercase text-muted-foreground mb-1">Total Budget</div>
                  <div className="text-2xl font-bold">$1,500,000</div>
                </div>
                <div className="p-4 border rounded-lg bg-muted/20">
                  <div className="text-xs font-bold uppercase text-muted-foreground mb-1">Target Completion</div>
                  <div className="text-2xl font-bold">Dec 31, 2024</div>
                </div>
              </div>

              {/* Locked State Overlay */}
              {isFinalized && (
                <div className="absolute inset-0 bg-background/20 backdrop-blur-[1px] flex items-center justify-center rounded-xl pointer-events-none">
                  <div className="bg-white/90 border shadow-xl p-4 rounded-lg flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span className="font-bold">This document is finalized and read-only.</span>
                  </div>
                </div>
              )}
            </div>
          </Tabs.Content>

          <Tabs.Content value="diff" className="outline-none">
            <DiffViewer />
          </Tabs.Content>

          <Tabs.Content value="activity" className="outline-none">
            <div className="bg-card border rounded-xl p-8 shadow-sm">
              <ActivityTimeline />
            </div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </MainLayout>
  );
};

// eslint-disable-next-line no-unused-vars
const TabTrigger = ({ value, icon: TabIcon, label }) => (
  <Tabs.Trigger
    value={value}
    className={cn(
      "flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 border-transparent transition-all",
      "data-[state=active]:border-primary data-[state=active]:text-primary text-muted-foreground hover:text-foreground"
    )}
  >
    <TabIcon className="w-4 h-4" />
    {label}
  </Tabs.Trigger>
);
