import { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { CURRICULUM, DesignTrack } from './data/curriculum';
import { TopNav } from './components/TopNav';
import { Sidebar } from './components/Sidebar';
import { InteractiveDiagramSandbox } from './components/InteractiveDiagramSandbox';
import { TopicScaffoldView } from './components/TopicScaffoldView';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem('archcraft-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  } catch {
    // Fallback to light mode if storage is unavailable
  }
  return 'light';
}

export default function App() {
  const [activeTrack, setActiveTrack] = useState<DesignTrack>('hld');
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('archcraft-theme', theme);
    } catch {
      // Ignore storage write issues in restricted frames
    }
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTrack, selectedSubtopicId]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectTrack = (track: DesignTrack) => {
    if (track === activeTrack) return;
    setActiveTrack(track);
    setSelectedSubtopicId(null);
  };

  const handleStartFirstTopic = () => {
    const firstTopic = CURRICULUM[activeTrack][0]?.subtopics[0];
    if (firstTopic) {
      setSelectedSubtopicId(firstTopic.id);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-150">
        <TopNav
          activeTrack={activeTrack}
          onSelectTrack={handleSelectTrack}
          isViewingTopic={selectedSubtopicId !== null}
          onGoHome={() => setSelectedSubtopicId(null)}
          onStartFirstTopic={handleStartFirstTopic}
          onToggleMobileSidebar={() => setMobileSidebarOpen((prev) => !prev)}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <div className="flex-1 flex min-h-0">
          <Sidebar
            activeTrack={activeTrack}
            selectedSubtopicId={selectedSubtopicId}
            onSelectSubtopic={(id) => setSelectedSubtopicId(id)}
            onSelectLanding={() => setSelectedSubtopicId(null)}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          <main className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              {selectedSubtopicId === null ? (
                <InteractiveDiagramSandbox
                  key={`landing-${activeTrack}`}
                  activeTrack={activeTrack}
                  onJumpToSubtopic={(id) => setSelectedSubtopicId(id)}
                />
              ) : (
                <TopicScaffoldView
                  key={`topic-${activeTrack}-${selectedSubtopicId}`}
                  activeTrack={activeTrack}
                  subtopicId={selectedSubtopicId}
                  onSelectSubtopic={(id) => setSelectedSubtopicId(id)}
                  onBackToLanding={() => setSelectedSubtopicId(null)}
                />
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}
