import React, { useState, useEffect } from 'react';
import {
  Globe,
  Scale,
  Shield,
  Zap,
  Database,
  Layers,
  Cpu,
  Lock,
  GitBranch,
  Radio,
  Box,
  HardDrive,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  X,
  GripVertical,
  ArrowUpRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CURRICULUM, DesignTrack, getCurriculumStats } from '../data/curriculum';
import {
  SANDBOX_PRESETS,
  PaletteComponent,
  DropSlot,
} from '../data/sandboxPresets';

interface InteractiveDiagramSandboxProps {
  activeTrack: DesignTrack;
  onJumpToSubtopic: (subtopicId: string) => void;
}

const ICON_MAP: Record<PaletteComponent['iconKey'], React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  scale: Scale,
  shield: Shield,
  zap: Zap,
  database: Database,
  layers: Layers,
  cpu: Cpu,
  lock: Lock,
  'git-branch': GitBranch,
  radio: Radio,
  box: Box,
  'hard-drive': HardDrive,
};

function buildCurvePath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const dx = (to.x - from.x) * 0.55;
  return `M ${from.x} ${from.y} C ${from.x + dx} ${from.y}, ${to.x - dx} ${to.y}, ${to.x} ${to.y}`;
}

export function InteractiveDiagramSandbox({
  activeTrack,
  onJumpToSubtopic,
}: InteractiveDiagramSandboxProps) {
  const preset = SANDBOX_PRESETS[activeTrack];
  const stats = getCurriculumStats(activeTrack);
  const modules = CURRICULUM[activeTrack];

  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [draggedComponentId, setDraggedComponentId] = useState<string | null>(null);
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);
  const [hoveredSlotId, setHoveredSlotId] = useState<string | null>(null);
  const [simulatingFlow, setSimulatingFlow] = useState(true);

  useEffect(() => {
    const firstSlot = SANDBOX_PRESETS[activeTrack].dropSlots[0];
    setPlaced(firstSlot ? { [firstSlot.id]: firstSlot.recommendedId } : {});
    setDraggedComponentId(null);
    setSelectedComponentId(null);
    setHoveredSlotId(null);
  }, [activeTrack]);

  const componentById = (id: string) => preset.palette.find((c) => c.id === id);

  const filledCount = Object.keys(placed).length;
  const totalSlots = preset.dropSlots.length;

  const assignToSlot = (slotId: string, componentId: string) => {
    setPlaced((prev) => ({ ...prev, [slotId]: componentId }));
    setSelectedComponentId(null);
    setDraggedComponentId(null);
    setHoveredSlotId(null);
  };

  const removeFromSlot = (slotId: string) => {
    setPlaced((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  };

  const handleAutoAssemble = () => {
    const full: Record<string, string> = {};
    preset.dropSlots.forEach((slot) => {
      full[slot.id] = slot.recommendedId;
    });
    setPlaced(full);
    setSelectedComponentId(null);
  };

  const handleClearAll = () => {
    setPlaced({});
    setSelectedComponentId(null);
  };

  const handleDragStart = (e: React.DragEvent, componentId: string) => {
    e.dataTransfer.setData('text/plain', componentId);
    e.dataTransfer.effectAllowed = 'copy';
    setDraggedComponentId(componentId);
    setSelectedComponentId(componentId);
  };

  const handleDragEnd = () => {
    setDraggedComponentId(null);
    setHoveredSlotId(null);
  };

  const handleDropOnSlot = (e: React.DragEvent, slotId: string) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain') || draggedComponentId;
    if (id) {
      assignToSlot(slotId, id);
    }
    setHoveredSlotId(null);
  };

  const handleSlotClick = (slot: DropSlot) => {
    if (selectedComponentId) {
      assignToSlot(slot.id, selectedComponentId);
    }
  };

  const stageAnchors = [
    {
      label: 'Phase 01',
      title: modules[0]?.title ?? 'Foundations',
      summary: `${modules[0]?.subtopics.length ?? 0} foundational concepts to frame constraints and design tradeoffs.`,
      firstSubtopicId: modules[0]?.subtopics[0]?.id,
    },
    {
      label: 'Phase 02',
      title: modules[Math.floor(modules.length / 2)]?.title ?? 'Core Building Blocks',
      summary: `${modules[Math.floor(modules.length / 2)]?.subtopics.length ?? 0} deep-dive topics on architectural building blocks and patterns.`,
      firstSubtopicId: modules[Math.floor(modules.length / 2)]?.subtopics[0]?.id,
    },
    {
      label: 'Phase 03',
      title: modules[modules.length - 1]?.title ?? 'Applied Case Studies',
      summary: `${modules[modules.length - 1]?.subtopics.length ?? 0} end-to-end interview walkthroughs combining every layer.`,
      firstSubtopicId: modules[modules.length - 1]?.subtopics[0]?.id,
    },
  ];

  return (
    <motion.div
      key={activeTrack}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1120px] mx-auto px-5 sm:px-8 py-8 lg:py-10 space-y-10"
    >
      {/* Editorial Hero Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-blue-700 dark:text-blue-400">{preset.trackTitle}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{stats.moduleCount} consolidated modules</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{stats.subtopicCount} topics ready</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 max-w-2xl [text-wrap:balance]">
          {preset.heroTitle}
        </h1>

        <p className="text-[15px] sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          {preset.heroSubtitle}
        </p>
      </section>

      {/* Focal Anchor: Interactive Placeholder Diagram + Drag & Drop Zones */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        {/* Workbench Toolbar */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              {preset.diagramTitle}
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">
              {selectedComponentId
                ? `Selected "${componentById(selectedComponentId)?.name}" — click any dashed zone on the canvas to place it.`
                : preset.diagramSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400 mr-2 tabular-nums">
              {filledCount} / {totalSlots} zones filled
            </span>

            <button
              type="button"
              onClick={() => setSimulatingFlow((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                simulatingFlow
                  ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100/70 dark:hover:bg-blue-500/25'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {simulatingFlow ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{simulatingFlow ? 'Pause Flow' : 'Simulate Flow'}</span>
            </button>

            <button
              type="button"
              onClick={handleAutoAssemble}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Auto-Fill</span>
            </button>

            <button
              type="button"
              onClick={handleClearAll}
              disabled={filledCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Diagram Stage Canvas */}
        <div className="blueprint-grid overflow-x-auto border-b border-slate-200 dark:border-slate-800">
          <div className="relative w-[920px] h-[420px] mx-auto select-none">
            {/* SVG Connections & Animated Flow Pulses */}
            <svg
              width="920"
              height="420"
              viewBox="0 0 920 420"
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
            >
              <defs>
                <marker
                  id="arrow-slate"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" className="fill-slate-400 dark:fill-slate-600" />
                </marker>
                <marker
                  id="arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" className="fill-blue-600 dark:fill-blue-400" />
                </marker>
              </defs>

              {preset.edges.map((edge, idx) => {
                const pathD = buildCurvePath(edge.from, edge.to);
                const midX = (edge.from.x + edge.to.x) / 2;
                const midY = (edge.from.y + edge.to.y) / 2;
                const isActive = simulatingFlow && filledCount > 0;

                return (
                  <g key={edge.id}>
                    <path
                      d={pathD}
                      fill="none"
                      strokeWidth={isActive ? 2 : 1.75}
                      strokeDasharray={edge.dashed ? '5 4' : undefined}
                      markerEnd={isActive ? 'url(#arrow-blue)' : 'url(#arrow-slate)'}
                      className={`transition-colors duration-200 ${
                        isActive
                          ? 'stroke-blue-500 dark:stroke-blue-400'
                          : 'stroke-slate-300 dark:stroke-slate-700'
                      }`}
                    />

                    {edge.label && (
                      <g transform={`translate(${midX}, ${midY - 8})`}>
                        <rect
                          x="-22"
                          y="-9"
                          width="44"
                          height="16"
                          rx="4"
                          className="fill-[#f8fafc] dark:fill-[#0b1120]"
                        />
                        <text
                          textAnchor="middle"
                          y="2"
                          className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}

                    {isActive && (
                      <circle r="3.5" className="fill-blue-600 dark:fill-blue-400">
                        <animateMotion
                          dur={`${1.6 + idx * 0.25}s`}
                          repeatCount="indefinite"
                          path={pathD}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Fixed Anchor Nodes */}
            {preset.fixedNodes.map((node) => (
              <div
                key={node.id}
                style={{ left: node.x, top: node.y }}
                className={`absolute w-[168px] h-[80px] rounded-xl p-3 flex flex-col justify-center border ${
                  node.kind === 'core'
                    ? 'bg-slate-900 dark:bg-blue-600 border-slate-800 dark:border-blue-500 text-white'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100'
                }`}
              >
                <span
                  className={`font-mono text-[10px] ${
                    node.kind === 'core'
                      ? 'text-slate-400 dark:text-blue-100'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {node.kind === 'entry' ? 'Entry Point' : 'Core Service'}
                </span>
                <p className="font-display text-[13px] font-semibold leading-tight mt-0.5 truncate">
                  {node.title}
                </p>
                <p
                  className={`text-[11px] mt-0.5 truncate ${
                    node.kind === 'core'
                      ? 'text-slate-300 dark:text-blue-100/90'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {node.subtitle}
                </p>
              </div>
            ))}

            {/* Interactive Drop Zones */}
            {preset.dropSlots.map((slot) => {
              const placedCompId = placed[slot.id];
              const placedComp = placedCompId ? componentById(placedCompId) : undefined;
              const isHovered = hoveredSlotId === slot.id;
              const isMatched =
                placedComp && slot.acceptedCategories.includes(placedComp.category);
              const Icon = placedComp ? ICON_MAP[placedComp.iconKey] : null;

              return (
                <motion.div
                  key={slot.id}
                  layout
                  style={{ left: slot.x, top: slot.y }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'copy';
                    if (hoveredSlotId !== slot.id) setHoveredSlotId(slot.id);
                  }}
                  onDragLeave={() => {
                    if (hoveredSlotId === slot.id) setHoveredSlotId(null);
                  }}
                  onDrop={(e) => handleDropOnSlot(e, slot.id)}
                  onClick={() => handleSlotClick(slot)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSlotClick(slot);
                    }
                  }}
                  aria-label={`${slot.label}: ${placedComp ? placedComp.name : 'Empty drop zone'}`}
                  className={`absolute w-[184px] h-[82px] rounded-xl p-3 transition-all duration-150 ${
                    placedComp
                      ? isMatched
                        ? 'bg-white dark:bg-slate-900 border border-emerald-500/70 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border border-amber-500/80 shadow-sm'
                      : isHovered || selectedComponentId
                      ? 'bg-blue-50/80 dark:bg-blue-950/60 border-2 border-dashed border-blue-500 cursor-pointer'
                      : 'bg-white/80 dark:bg-slate-900/80 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 cursor-pointer'
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {placedComp && Icon ? (
                      <motion.div
                        key={placedComp.id}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.16 }}
                        className="h-full flex flex-col justify-between"
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`inline-flex items-center justify-center w-6 h-6 rounded-md shrink-0 ${
                                isMatched
                                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                                  : 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              <Icon className="w-3.5 h-3.5" />
                            </span>
                            <span className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {placedComp.name}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFromSlot(slot.id);
                            }}
                            aria-label={`Remove ${placedComp.name} from ${slot.label}`}
                            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 rounded transition-colors shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-100 dark:border-slate-800">
                          <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {placedComp.spec}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] font-medium shrink-0 ${
                              isMatched
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {isMatched ? (
                              <>
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Fit</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="w-3 h-3" />
                                <span>Check</span>
                              </>
                            )}
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full flex flex-col justify-center"
                      >
                        <p className="font-display text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                          {slot.label}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug mt-0.5 line-clamp-2">
                          {isHovered ? 'Release to place component' : slot.hint}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Draggable Component Tray */}
        <div className="p-5 bg-slate-50/70 dark:bg-slate-950/50">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <h3 className="font-display text-xs font-semibold text-slate-700 dark:text-slate-300">
              Architectural Components — Drag onto a zone or click to select
            </h3>
            {selectedComponentId && (
              <button
                type="button"
                onClick={() => setSelectedComponentId(null)}
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
              >
                Cancel selection
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {preset.palette.map((item) => {
              const Icon = ICON_MAP[item.iconKey];
              const isSelected = selectedComponentId === item.id;
              const isPlacedSomewhere = Object.values(placed).includes(item.id);

              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() =>
                    setSelectedComponentId((prev) => (prev === item.id ? null : item.id))
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedComponentId((prev) => (prev === item.id ? null : item.id));
                    }
                  }}
                  className={`group flex items-start gap-3 p-3 rounded-xl border bg-white dark:bg-slate-900 cursor-grab active:cursor-grabbing transition-all duration-150 ${
                    isSelected
                      ? 'border-blue-600 dark:border-blue-500 ring-2 ring-blue-600/20'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/15 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-display text-[13px] font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {item.name}
                      </p>
                      <GripVertical className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-slate-500 dark:group-hover:text-slate-400 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {item.shortRole}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 dark:text-slate-500 mt-1.5 flex items-center gap-1.5">
                      <span className="truncate">{item.spec}</span>
                      {isPlacedSomewhere && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-sans font-medium">
                            Placed
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consolidated Roadmap Progression Strip */}
      <section className="pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-baseline justify-between gap-4 mb-5">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Structured Learning Path
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Select any topic in the left sidebar to open its blueprint
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stageAnchors.map((stage) => (
            <div key={stage.label} className="space-y-2">
              <p className="font-mono text-xs text-slate-400 dark:text-slate-500">{stage.label}</p>
              <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-100">
                {stage.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {stage.summary}
              </p>
              {stage.firstSubtopicId && (
                <button
                  type="button"
                  onClick={() => onJumpToSubtopic(stage.firstSubtopicId!)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 pt-1"
                >
                  <span>Open first topic</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
