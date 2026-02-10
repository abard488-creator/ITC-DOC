import React from 'react';
import { AlertTriangle, XCircle, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export const ValidationBanner = ({ type = 'warning', title, message, actionLabel, onAction }) => {
  const isError = type === 'error';

  return (
    <div className={cn(
      "flex items-start gap-4 p-4 rounded-lg border animate-in slide-in-from-top-2 duration-300",
      isError
        ? "bg-red-50 border-red-200 text-red-900"
        : "bg-orange-50 border-orange-200 text-orange-900"
    )}>
      <div className="shrink-0 mt-0.5">
        {isError ? (
          <XCircle className="w-5 h-5 text-red-600" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-orange-600" />
        )}
      </div>
      <div className="flex-1 space-y-1">
        <h4 className="text-sm font-bold leading-none">{title}</h4>
        <p className="text-xs opacity-80">{message}</p>
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className={cn(
            "shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all shadow-sm",
            isError
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-orange-600 text-white hover:bg-orange-700"
          )}
        >
          {actionLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export const ValidationList = () => {
  const handleFix = (field) => {
    console.log(`Navigating to fix: ${field}`);
    const element = document.getElementById(field);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.classList.add('ring-2', 'ring-offset-2', 'ring-primary');
      setTimeout(() => element.classList.remove('ring-2', 'ring-offset-2', 'ring-primary'), 3000);
    }
  };

  return (
    <div className="space-y-3">
      <ValidationBanner
        type="error"
        title="Missing Cover Letter"
        message="A formal cover letter is mandatory for government-grade proposals. Please upload one to continue."
        actionLabel="Add Now"
        onAction={() => handleFix('cover-letter-input')}
      />
      <ValidationBanner
        type="warning"
        title="Index Outdated"
        message="The document index doesn't reflect the latest annexure additions. Regenerate to ensure compliance."
        actionLabel="Regenerate Index"
        onAction={() => handleFix('document-index')}
      />
    </div>
  );
};
