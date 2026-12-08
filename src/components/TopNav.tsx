import { Menu, Compass, ArrowRight, Layers, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { DesignTrack } from '../data/curriculum';

interface TopNavProps {
  activeTrack: DesignTrack;
  onSelectTrack: (track: DesignTrack) => void;
  isViewingTopic: boolean;
  onGoHome: () => void;
  onStartFirstTopic: () => void;
  onToggleMobileSidebar: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const TRACK_TABS: Array<{ id: DesignTrack; label: string; shortLabel: string }> = [
  { id: 'hld', label: 'High-Level System Design', shortLabel: 'High-Level Design' },
  { id: 'lld', label: 'Low-Level System Design', shortLabel: 'Low-Level Design' },
];

export function TopNav({
  activeTrack,
  onSelectTrack,
  isViewingTopic,
  onGoHome,
  onStartFirstTopic,
  onToggleMobileSidebar,
  theme,
  onToggleTheme,
}: TopNavProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex items-center justify-between gap-4 lg:gap-8 transition-colors duration-150">
      {/* Zone 1: Brand Wordmark (+ mobile menu trigger) */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleMobileSidebar}
          aria-label="Toggle topics navigation"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-md"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 dark:bg-blue-600 text-white">
            <Layers className="w-4 h-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
            ArchCraft
          </span>
        </button>
      </div>

      {/* Zone 2: HLD & LLD Navigation Tabs */}
      <nav aria-label="System Design Tracks" className="flex items-center h-full gap-1 sm:gap-2">
        {TRACK_TABS.map((tab) => {
          const isActive = activeTrack === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTrack(tab.id)}
              className={`relative h-full px-3 sm:px-4 inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 ${
                isActive
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.shortLabel}</span>
              {isActive && (
                <motion.span
                  layoutId="active-track-underline"
                  transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                  className="absolute bottom-0 left-2 right-2 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full"
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Action & Corner Light/Dark Mode Switch */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="hidden md:flex items-center">
          {isViewingTopic ? (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Landing Sandbox</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onStartFirstTopic}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Explore Topics</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
        </button>
      </div>
    </header>
  );
}
