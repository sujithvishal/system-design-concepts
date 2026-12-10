import { useId, useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { SimpleExplanation } from '../types/lesson';

interface SimpleExplanationToggleProps {
  explanation: SimpleExplanation;
}

export function SimpleExplanationToggle({ explanation }: SimpleExplanationToggleProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl">
      <button
        type="button"
        onClick={() => setOpen((isOpen) => !isOpen)}
        aria-expanded={open}
        aria-controls={panelId}
        className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
      >
        <span className="flex items-center gap-2 min-w-0">
          <MessageCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
          <span className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            {open ? 'Got it, close' : 'Talk me through it'}
          </span>
          <span className="hidden sm:inline text-xs text-slate-500 dark:text-slate-400 truncate">
            The same idea in everyday words
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          id={panelId}
          className="px-5 pb-5 space-y-4 border-t border-slate-200 dark:border-slate-800"
        >
          <p className="pt-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {explanation.example}
          </p>
          <ul className="space-y-3">
            {explanation.points.map((point) => (
              <li key={point.heading} className="text-sm leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {point.heading}:{' '}
                </span>
                <span className="text-slate-600 dark:text-slate-400">{point.body}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-600 dark:text-slate-400 pt-3 border-t border-slate-200/80 dark:border-slate-800">
            <span className="font-semibold text-slate-900 dark:text-slate-100">Remember: </span>
            {explanation.remember}
          </p>
        </div>
      )}
    </div>
  );
}
