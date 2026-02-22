'use client';

import { AlertTriangle, AlertCircle, Info, Lightbulb } from 'lucide-react';

export interface ValidationWarning {
  severity: 'info' | 'warning' | 'critical';
  field: string;
  message: string;
  suggestion?: string;
}

interface Props {
  warnings: ValidationWarning[];
  isLoading?: boolean;
}

export function ValidationWarnings({ warnings, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="mt-6 p-4 rounded-2xl bg-[#0f0f0f] border border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-[#c9a66b]/30 border-t-[#c9a66b] rounded-full animate-spin" />
          <span className="text-sm text-[#888]">AI reviewing inputs...</span>
        </div>
      </div>
    );
  }

  if (warnings.length === 0) return null;

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-danger/10 border-danger/30 text-danger';
      case 'warning':
        return 'bg-warning/10 border-warning/30 text-warning';
      default:
        return 'bg-[#c9a66b]/10 border-[#c9a66b]/30 text-[#c9a66b]';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  return (
    <div className="mt-6 space-y-3">
      <div className="flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-[#c9a66b]" />
        <h4 className="text-sm font-medium text-[#888]">AI Review</h4>
      </div>
      {warnings.map((warning, index) => (
        <div
          key={index}
          className={`p-4 rounded-2xl border ${getSeverityStyles(warning.severity)}`}
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0">
              {getSeverityIcon(warning.severity)}
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-[#fafafa]">
                {warning.message}
              </p>
              {warning.suggestion && (
                <p className="text-sm text-[#888] mt-1">
                  Suggestion: {warning.suggestion}
                </p>
              )}
              <p className="text-xs text-[#555] mt-1">
                Field: {warning.field}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
