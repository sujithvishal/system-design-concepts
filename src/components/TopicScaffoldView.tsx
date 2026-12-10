import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Layers,
  Check,
  AlertCircle,
  Lightbulb,
  CheckSquare,
} from 'lucide-react';
import { motion } from 'motion/react';
import { DesignTrack, findSubtopicContext } from '../data/curriculum';
import { getLessonContent } from '../data/lessonsIndex';
import { TopicDiagram } from './TopicDiagrams';
import { JavaCodeBlock } from './JavaCodeBlock';
import { SimpleExplanationToggle } from './SimpleExplanationToggle';

interface TopicScaffoldViewProps {
  activeTrack: DesignTrack;
  subtopicId: string;
  onSelectSubtopic: (subtopicId: string) => void;
  onBackToLanding: () => void;
}

export function TopicScaffoldView({
  activeTrack,
  subtopicId,
  onSelectSubtopic,
  onBackToLanding,
}: TopicScaffoldViewProps) {
  const context = findSubtopicContext(activeTrack, subtopicId);

  if (!context) {
    return null;
  }

  const { current, prev, next, index, total } = context;
  const lesson = getLessonContent(subtopicId);
  const trackName =
    activeTrack === 'hld' ? 'High-Level System Design' : 'Low-Level System Design';

  return (
    <motion.article
      key={`${activeTrack}-${subtopicId}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[960px] mx-auto px-5 sm:px-8 py-8 lg:py-10 space-y-10"
    >
      {/* Breadcrumb, Title & Unboxed Metadata */}
      <header className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-blue-700 dark:text-blue-400">{trackName}</span>
          <span aria-hidden="true">/</span>
          <span>
            {current.module.number}. {current.module.title}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            Topic {index + 1} of {total}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 [text-wrap:balance]">
          {current.subtopic.title}
        </h1>

        {lesson ? (
          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{lesson.readTime}</span>
              <span aria-hidden="true">·</span>
              <span>
                {lesson.diagramMode === 'interactive'
                  ? 'Interactive diagram'
                  : 'Visual diagram'}
                {lesson.secondaryDiagram ? ' + bonus visual' : ''}
              </span>
              {lesson.javaSection && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Java 17+ implementation</span>
                </>
              )}
            </div>

            <nav
              aria-label="On this page"
              className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              <a
                href="#section-theory"
                className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
              >
                01. Theory
              </a>
              <a
                href="#section-diagram"
                className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
              >
                02. Diagram{lesson.secondaryDiagram ? 's' : ''}
              </a>
              {lesson.javaSection && (
                <a
                  href="#section-java"
                  className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors whitespace-nowrap"
                >
                  03. Java Code
                </a>
              )}
            </nav>
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Content scaffold <span aria-hidden="true">·</span> Theory, diagram &amp; Java implementation queued
          </p>
        )}
      </header>

      {lesson ? (
        <div className="space-y-12">
          {/* SECTION 01: CONCEPT THEORY & INTUITION */}
          <section id="section-theory" className="scroll-mt-24 space-y-8">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                01. Concept Theory
              </h2>
              <p className="text-[15px] sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-[74ch]">
                {lesson.summary}
              </p>
            </div>

            {lesson.mentalModel && (
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Intuition: {lesson.mentalModel.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lesson.mentalModel.analogy}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Core takeaway:{' '}
                  </span>
                  {lesson.mentalModel.takeaway}
                </p>
              </div>
            )}

            {lesson.simpleExplanation && (
              <SimpleExplanationToggle explanation={lesson.simpleExplanation} />
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-1">
              {lesson.concepts.map((concept, idx) => (
                <div
                  key={concept.heading}
                  className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {concept.heading}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {concept.body}
                  </p>
                </div>
              ))}
            </div>

            {lesson.deepDive && (
              <div className="space-y-3 pt-1">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {lesson.deepDive.title}
                  </h3>
                  {lesson.deepDive.subtitle && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {lesson.deepDive.subtitle}
                    </p>
                  )}
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-100 dark:divide-slate-800">
                  {lesson.deepDive.items.map((item) => (
                    <div
                      key={item.label}
                      className="p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6"
                    >
                      <div className="space-y-1 flex-1">
                        <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {item.label}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                      {item.metric && (
                        <span className="font-mono text-xs font-medium text-blue-700 dark:text-blue-400 tabular-nums shrink-0">
                          {item.metric}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {lesson.comparison && (
              <div className="space-y-3 pt-1">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {lesson.comparison.title}
                </h3>
                <div className="overflow-x-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-300">
                        <th className="py-3 px-4 font-semibold w-44">Dimension</th>
                        <th className="py-3 px-4 font-semibold">
                          {lesson.comparison.leftHeader}
                        </th>
                        <th className="py-3 px-4 font-semibold">
                          {lesson.comparison.rightHeader}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {lesson.comparison.rows.map((row) => (
                        <tr key={row.dimension} className="align-top">
                          <td className="py-3 px-4 font-medium text-slate-900 dark:text-slate-100">
                            {row.dimension}
                          </td>
                          <td className="py-3 px-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                            {row.left}
                          </td>
                          <td className="py-3 px-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                            {row.right}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>When to Apply</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {lesson.whenToUse.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-slate-300 dark:text-slate-600 select-none mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Key Trade-Offs &amp; Pitfalls</span>
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {lesson.tradeoffs.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-slate-300 dark:text-slate-600 select-none mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 02: INTERACTIVE OR VISUAL ARCHITECTURE DIAGRAM(S) */}
          <section
            id="section-diagram"
            className="scroll-mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6"
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    02. {lesson.diagramTitle}
                  </h2>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {lesson.diagramMode === 'interactive'
                      ? 'Interactive Exploration'
                      : 'Visual Architecture Schematic'}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[72ch]">
                  {lesson.diagramCaption}
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
                <TopicDiagram diagramId={lesson.diagramId} />
              </div>
            </div>

            {lesson.secondaryDiagram && (
              <div className="space-y-4 pt-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                      {lesson.secondaryDiagram.diagramTitle}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {lesson.secondaryDiagram.diagramMode === 'interactive'
                        ? 'Interactive Exploration'
                        : 'Reference Visual'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[72ch]">
                    {lesson.secondaryDiagram.diagramCaption}
                  </p>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
                  <TopicDiagram diagramId={lesson.secondaryDiagram.diagramId} />
                </div>
              </div>
            )}
          </section>

          {/* SECTION 03: JAVA IMPLEMENTATION */}
          {lesson.javaSection && (
            <section
              id="section-java"
              className="scroll-mt-24 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4"
            >
              <div className="space-y-1.5">
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  03. {lesson.javaSection.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-[72ch]">
                  {lesson.javaSection.description}
                </p>
              </div>

              <JavaCodeBlock files={lesson.javaSection.files} />
            </section>
          )}

          {lesson.interviewChecklist && lesson.interviewChecklist.length > 0 && (
            <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Design Review &amp; Interview Checkpoints</span>
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-600 dark:text-slate-300">
                {lesson.interviewChecklist.map((point) => (
                  <li
                    key={point}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 leading-relaxed"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ) : (
        <section className="space-y-6">
          <div className="blueprint-grid border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 sm:p-10 text-center flex flex-col items-center justify-center min-h-[340px]">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 mb-4">
              <Layers className="w-5 h-5" />
            </span>

            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Lesson Content Coming Next
            </h2>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mt-2 leading-relaxed">
              This page follows the standard three-part structure for{' '}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {current.subtopic.title}
              </span>
              : Concept Theory, Architecture Diagram, and Java Implementation.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onBackToLanding}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Return to Interactive Sandbox</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Previous / Next Topic Navigation */}
      <nav
        aria-label="Topic pagination"
        className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4"
      >
        {prev ? (
          <button
            type="button"
            onClick={() => onSelectSubtopic(prev.subtopic.id)}
            className="group flex items-center gap-3 text-left max-w-[46%] p-3 -ml-3 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Previous</p>
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {prev.subtopic.title}
              </p>
            </div>
          </button>
        ) : (
          <div />
        )}

        {next ? (
          <button
            type="button"
            onClick={() => onSelectSubtopic(next.subtopic.id)}
            className="group flex items-center gap-3 text-right max-w-[46%] p-3 -mr-3 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors ml-auto"
          >
            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">Next</p>
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                {next.subtopic.title}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
          </button>
        ) : (
          <div />
        )}
      </nav>
    </motion.article>
  );
}
