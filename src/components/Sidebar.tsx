import { useState, useMemo, useEffect } from 'react';
import { ChevronDown, Search, X, LayoutGrid, ChevronsUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CURRICULUM, DesignTrack, getCurriculumStats } from '../data/curriculum';
import { hasLessonContent } from '../data/lessonsIndex';

interface SidebarProps {
  activeTrack: DesignTrack;
  selectedSubtopicId: string | null;
  onSelectSubtopic: (subtopicId: string) => void;
  onSelectLanding: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeTrack,
  selectedSubtopicId,
  onSelectSubtopic,
  onSelectLanding,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const modules = CURRICULUM[activeTrack];
  const stats = getCurriculumStats(activeTrack);

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  // Default to expanding the first three modules whenever track switches
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    modules.forEach((mod, idx) => {
      initial[mod.id] = idx < 3;
    });
    setExpandedModules(initial);
    setSearchQuery('');
  }, [activeTrack, modules]);

  // Ensure the module containing the active subtopic stays expanded
  useEffect(() => {
    if (!selectedSubtopicId) return;
    const owner = modules.find((m) => m.subtopics.some((s) => s.id === selectedSubtopicId));
    if (owner) {
      setExpandedModules((prev) => ({ ...prev, [owner.id]: true }));
    }
  }, [selectedSubtopicId, modules]);

  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return modules;

    return modules
      .map((mod) => {
        const moduleMatches = mod.title.toLowerCase().includes(query);
        const matchingSubtopics = mod.subtopics.filter((s) =>
          s.title.toLowerCase().includes(query)
        );
        if (moduleMatches) return mod;
        if (matchingSubtopics.length > 0) {
          return { ...mod, subtopics: matchingSubtopics };
        }
        return null;
      })
      .filter((mod): mod is NonNullable<typeof mod> => mod !== null);
  }, [modules, searchQuery]);

  const allExpanded = modules.every((m) => expandedModules[m.id]);

  const handleToggleAll = () => {
    const nextState: Record<string, boolean> = {};
    modules.forEach((m) => {
      nextState[m.id] = !allExpanded;
    });
    setExpandedModules(nextState);
  };

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const handleTopicClick = (subtopicId: string) => {
    onSelectSubtopic(subtopicId);
    onCloseMobile();
  };

  const handleLandingClick = () => {
    onSelectLanding();
    onCloseMobile();
  };

  const sidebarInner = (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-colors duration-150">
      {/* Track Summary & Filter Header */}
      <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 space-y-3 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
              {activeTrack === 'hld' ? 'High-Level Curriculum' : 'Low-Level Curriculum'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
              {stats.moduleCount} modules <span aria-hidden="true">·</span> {stats.subtopicCount} topics
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleToggleAll}
              title={allExpanded ? 'Collapse all modules' : 'Expand all modules'}
              className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap"
            >
              <ChevronsUpDown className="w-3.5 h-3.5" />
              <span>{allExpanded ? 'Collapse' : 'Expand'}</span>
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close topics navigation"
              className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Filter ${activeTrack === 'hld' ? 'HLD' : 'LLD'} topics...`}
            aria-label="Filter topics"
            className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Curriculum Tree */}
      <div className="flex-1 overflow-y-auto sidebar-scroll p-3 space-y-1.5">
        {/* Interactive Sandbox Landing Entry */}
        <button
          type="button"
          onClick={handleLandingClick}
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm font-medium transition-colors ${
            selectedSubtopicId === null
              ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <LayoutGrid className="w-4 h-4 shrink-0" />
          <span className="truncate">Overview &amp; Sandbox</span>
        </button>

        <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />

        {filteredModules.length === 0 ? (
          <div className="px-3 py-8 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No topics match &quot;{searchQuery}&quot;
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-2 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
            >
              Reset filter
            </button>
          </div>
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTrack}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="space-y-1"
            >
              {filteredModules.map((mod) => {
                const isOpen = searchQuery.trim().length > 0 || Boolean(expandedModules[mod.id]);
                const hasSelectedChild = mod.subtopics.some((s) => s.id === selectedSubtopicId);

                return (
                  <div key={mod.id} className="rounded-lg">
                    <button
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left transition-colors ${
                        hasSelectedChild
                          ? 'text-slate-900 dark:text-slate-50 bg-slate-50/90 dark:bg-slate-800/80'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <span className="flex items-baseline gap-2 min-w-0">
                        <span className="font-mono text-[11px] font-medium text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                          {mod.number}.
                        </span>
                        <span className="font-display text-[13px] font-semibold leading-snug truncate">
                          {mod.title}
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                          {mod.subtopics.length}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-slate-400 dark:text-slate-500 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-slate-600 dark:text-slate-300' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden pl-4 pr-1 pt-0.5 pb-1.5 space-y-0.5"
                        >
                          {mod.subtopics.map((sub) => {
                            const isSelected = selectedSubtopicId === sub.id;
                            const hasContent = hasLessonContent(sub.id);
                            return (
                              <li key={sub.id}>
                                <button
                                  type="button"
                                  onClick={() => handleTopicClick(sub.id)}
                                  className={`w-full flex items-center justify-between gap-2 text-left px-3 py-1.5 rounded-md text-[13px] leading-snug transition-colors ${
                                    isSelected
                                      ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-medium'
                                      : hasContent
                                      ? 'text-slate-800 dark:text-slate-200 font-medium hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/75 dark:hover:bg-slate-800/70'
                                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/75 dark:hover:bg-slate-800/60'
                                  }`}
                                >
                                  <span className="truncate">{sub.title}</span>
                                </button>
                              </li>
                            );
                          })}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Static Rail */}
      <aside
        aria-label="Topics Sidebar"
        className="hidden lg:block w-[308px] shrink-0 h-[calc(100vh-4rem)] sticky top-16"
      >
        {sidebarInner}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 420, damping: 38 }}
              className="relative z-10 w-[308px] max-w-[85vw] h-full shadow-xl"
            >
              {sidebarInner}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
