import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';

/* -------------------------------------------------------------------------- */
/* LLD 6: Association, Aggregation & Composition Lifecycle Tester             */
/* -------------------------------------------------------------------------- */
const RELATIONSHIPS = {
  association: {
    label: 'Association (Uses-A)',
    umlSymbol: 'Doctor ────────> Patient',
    parentName: 'Doctor ("Dr. Rao")',
    childName: 'Patient ("Maya")',
    childSurvives: true,
    beforeNote: 'Independent peers collaborating during an appointment method call.',
    afterNote: 'Doctor instance deleted -> Patient remains completely intact in memory.',
  },
  aggregation: {
    label: 'Aggregation (Weak Has-A)',
    umlSymbol: 'Playlist ◇────── Song',
    parentName: 'Playlist ("Focus Mix")',
    childName: 'Song ("Clair de Lune")',
    childSurvives: true,
    beforeNote: 'Song was created outside and passed into Playlist. Multiple playlists can share it.',
    afterNote: 'Playlist deleted -> Song survives independently in the music library.',
  },
  composition: {
    label: 'Composition (Strong Part-Of)',
    umlSymbol: 'House ◆────── Room',
    parentName: 'House ("42 Oak St")',
    childName: 'Room ("Kitchen", "Study")',
    childSurvives: false,
    beforeNote: 'Rooms are created inside House constructor and exclusively owned by House.',
    afterNote: 'House destroyed -> All owned Rooms are destroyed / garbage-collected with it.',
  },
};

export function ClassRelationshipsDiagram() {
  const [relKey, setRelKey] = useState<keyof typeof RELATIONSHIPS>('composition');
  const [parentDestroyed, setParentDestroyed] = useState(false);

  const rel = RELATIONSHIPS[relKey];

  const handleSelect = (key: keyof typeof RELATIONSHIPS) => {
    setRelKey(key);
    setParentDestroyed(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap p-1 bg-slate-100 dark:bg-slate-800 rounded-lg gap-1">
          {(Object.keys(RELATIONSHIPS) as Array<keyof typeof RELATIONSHIPS>).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelect(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                relKey === key
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {RELATIONSHIPS[key].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setParentDestroyed((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
            parentDestroyed
              ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
              : 'bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-100/70 dark:hover:bg-red-950'
          }`}
        >
          {parentDestroyed ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Recreate Parent</span>
            </>
          ) : (
            <>
              <Trash2 className="w-3.5 h-3.5" />
              <span>Destroy Parent Object</span>
            </>
          )}
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="text-center font-mono text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg py-2 px-3 max-w-md mx-auto">
          UML Notation:{' '}
          <span className="font-semibold text-slate-900 dark:text-slate-100">{rel.umlSymbol}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center max-w-2xl mx-auto">
          <div
            className={`md:col-span-5 rounded-xl border p-4 transition-all ${
              parentDestroyed
                ? 'bg-red-50/70 dark:bg-red-950/50 border-dashed border-red-300 dark:border-red-800 opacity-75'
                : 'bg-slate-900 dark:bg-blue-600 border-slate-900 dark:border-blue-500 text-white'
            }`}
          >
            <p
              className={`font-mono text-[10px] ${
                parentDestroyed ? 'text-red-700 dark:text-red-400' : 'text-sky-300 dark:text-blue-100'
              }`}
            >
              Parent / Whole Object
            </p>
            <p
              className={`font-display text-sm font-semibold mt-0.5 ${
                parentDestroyed ? 'line-through text-red-900 dark:text-red-200' : 'text-white'
              }`}
            >
              {rel.parentName}
            </p>
            <p
              className={`font-mono text-[11px] mt-2 ${
                parentDestroyed
                  ? 'text-red-700 dark:text-red-400'
                  : 'text-emerald-300 dark:text-emerald-200'
              }`}
            >
              {parentDestroyed ? 'DESTROYED / GC ELIGIBLE' : 'ALIVE ON HEAP'}
            </p>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center text-slate-400 dark:text-slate-500">
            <ArrowRight className="w-4 h-4" />
          </div>

          <div
            className={`md:col-span-5 rounded-xl border p-4 transition-all ${
              parentDestroyed && !rel.childSurvives
                ? 'bg-red-50/70 dark:bg-red-950/50 border-dashed border-red-300 dark:border-red-800 opacity-75'
                : 'bg-white dark:bg-slate-900 border-emerald-500/70'
            }`}
          >
            <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
              Child / Part Object
            </p>
            <p
              className={`font-display text-sm font-semibold mt-0.5 ${
                parentDestroyed && !rel.childSurvives
                  ? 'line-through text-red-900 dark:text-red-200'
                  : 'text-slate-900 dark:text-slate-100'
              }`}
            >
              {rel.childName}
            </p>
            <p
              className={`font-mono text-[11px] mt-2 font-medium ${
                parentDestroyed && !rel.childSurvives
                  ? 'text-red-700 dark:text-red-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {parentDestroyed
                ? rel.childSurvives
                  ? 'SURVIVES INDEPENDENTLY'
                  : 'DESTROYED WITH PARENT'
                : 'ALIVE ON HEAP'}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-slate-800 text-center">
          {parentDestroyed ? rel.afterNote : rel.beforeNote}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 7: Interfaces vs Abstract Classes Decision Navigator                   */
/* -------------------------------------------------------------------------- */
export function InterfacesAbstractDiagram() {
  const [needsSharedState, setNeedsSharedState] = useState(false);
  const [unrelatedClasses, setUnrelatedClasses] = useState(true);
  const [needsTemplateFlow, setNeedsTemplateFlow] = useState(false);

  const recommendation =
    needsSharedState && unrelatedClasses
      ? {
          choice: 'Interface + Skeletal Abstract Class',
          pattern: 'java.util.List + AbstractList pattern',
          reason:
            'Expose a clean public Interface so unrelated classes can implement the contract, and provide an optional Abstract Base Class holding shared fields and helper logic.',
        }
      : needsSharedState || needsTemplateFlow
      ? {
          choice: 'Abstract Class',
          pattern: 'Template Method Pattern',
          reason:
            'You have a tight "is-a" family that shares mutable instance state, constructor validation, or a fixed step-by-step template algorithm.',
        }
      : {
          choice: 'Interface',
          pattern: 'Strategy / Dependency Inversion Port',
          reason:
            'Define a lean "can-do" behavioral contract with zero state coupling—supporting multiple capability mix-ins and easy mocking.',
        };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          {
            label: 'Need shared mutable state / constructor?',
            value: needsSharedState,
            toggle: () => setNeedsSharedState((v) => !v),
          },
          {
            label: 'Unrelated classes need this capability?',
            value: unrelatedClasses,
            toggle: () => setUnrelatedClasses((v) => !v),
          },
          {
            label: 'Enforce fixed Template Method steps?',
            value: needsTemplateFlow,
            toggle: () => setNeedsTemplateFlow((v) => !v),
          },
        ].map((q) => (
          <button
            key={q.label}
            type="button"
            onClick={q.toggle}
            className={`text-left rounded-xl border p-3.5 transition-colors ${
              q.value
                ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-slate-900 dark:text-slate-100'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <p className="text-xs font-medium leading-snug">{q.label}</p>
            <p
              className={`font-mono text-xs mt-2 font-semibold ${
                q.value ? 'text-blue-700 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              {q.value ? 'YES' : 'NO'}
            </p>
          </button>
        ))}
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Recommended:{' '}
              <span className="text-blue-700 dark:text-blue-400">{recommendation.choice}</span>
            </p>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Fit: {recommendation.pattern}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {recommendation.reason}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 8: Interactive UML Class & Cardinality Blueprint                       */
/* -------------------------------------------------------------------------- */
const UML_ITEMS = [
  {
    id: 'branch',
    title: 'LibraryBranch (Aggregate Root)',
    notation: 'Class Box · Composition Owner',
    explanation: 'Holds - copies: Map<String, BookCopy>. Filled diamond (◆──) on LibraryBranch means BookCopy cannot exist outside a branch.',
  },
  {
    id: 'copy',
    title: 'BookCopy (1..* Multiplicity)',
    notation: 'Cardinality 0..* / 1..*',
    explanation: 'Multiple physical copies belong to one LibraryBranch. In Java, 0..* maps cleanly to a List, Set, or Map collection.',
  },
  {
    id: 'loan',
    title: 'Loan (Join Entity · 0..1 Optional)',
    notation: '- returnedDate: Optional<LocalDate>',
    explanation: 'Resolves the Many-to-Many relationship between Member and BookCopy. Cardinality 0..1 translates directly to Java Optional<T>.',
  },
  {
    id: 'policy',
    title: '«interface» FinePolicy (Realization)',
    notation: 'Dashed line + hollow triangle (- -▷)',
    explanation: 'StandardFinePolicy implements FinePolicy (Realization). Loan uses FinePolicy as a method parameter (dashed open Dependency arrow).',
  },
];

export function UmlClassCardinalityDiagram() {
  const [selectedId, setSelectedId] = useState('branch');
  const active = UML_ITEMS.find((i) => i.id === selectedId) ?? UML_ITEMS[0];

  return (
    <div className="space-y-4">
      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              id: 'branch',
              stereo: '«class»',
              name: 'LibraryBranch',
              fields: ['- branchId: String', '- copies: Map<Barcode, BookCopy>'],
              methods: ['+ registerCopy(bc, isbn)', '+ findCopy(bc): Optional'],
              rel: '1 ◆── 0..* BookCopy',
            },
            {
              id: 'copy',
              stereo: '«record»',
              name: 'BookCopy',
              fields: ['- barcode: String', '- isbn: String', '- available: boolean'],
              methods: ['+ isAvailable(): boolean'],
              rel: 'Part of LibraryBranch',
            },
            {
              id: 'loan',
              stereo: '«record»',
              name: 'Loan',
              fields: ['- loanId: String', '- dueDate: LocalDate', '- returnedDate: 0..1'],
              methods: ['+ computeFine(policy): double'],
              rel: 'Uses - - > FinePolicy',
            },
            {
              id: 'policy',
              stereo: '«interface»',
              name: 'FinePolicy',
              fields: ['(no mutable state)'],
              methods: ['+ calculateFine(days): double'],
              rel: '◁- - StandardFinePolicy',
            },
          ].map((box) => {
            const isSelected = selectedId === box.id;
            return (
              <button
                key={box.id}
                type="button"
                onClick={() => setSelectedId(box.id)}
                className={`text-left rounded-xl border overflow-hidden transition-all flex flex-col ${
                  isSelected
                    ? 'border-blue-600 dark:border-blue-500 ring-2 ring-blue-600/20 bg-white dark:bg-slate-900'
                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-400 dark:hover:border-slate-600'
                }`}
              >
                <div
                  className={`px-3 py-2 border-b ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-500'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <p
                    className={`font-mono text-[10px] ${
                      isSelected ? 'text-sky-300 dark:text-blue-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {box.stereo}
                  </p>
                  <p className="font-display text-xs font-semibold">{box.name}</p>
                </div>
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 font-mono text-[11px] text-slate-600 dark:text-slate-400 space-y-0.5">
                  {box.fields.map((f) => (
                    <p key={f} className="truncate">{f}</p>
                  ))}
                </div>
                <div className="px-3 py-2 font-mono text-[11px] text-slate-700 dark:text-slate-300 space-y-0.5 flex-1">
                  {box.methods.map((m) => (
                    <p key={m} className="truncate">{m}</p>
                  ))}
                </div>
                <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 font-mono text-[10px] text-blue-700 dark:text-blue-400">
                  {box.rel}
                </div>
              </button>
            );
          })}
        </div>

        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-1.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {active.title}
            </p>
            <span className="font-mono text-xs text-blue-700 dark:text-blue-400">
              {active.notation}
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {active.explanation}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 9A: Interactive Sequence Diagram (Happy Path vs Rollback Path)         */
/* -------------------------------------------------------------------------- */
const SEQUENCE_FLOWS = {
  approved: [
    { from: 'Client', to: 'OrderService', msg: '1. checkout(orderId, seatId)', kind: 'call' },
    { from: 'OrderService', to: 'InventoryLock', msg: '2. tryLock(seatId, ttl=5m) -> true', kind: 'call' },
    { from: 'OrderService', to: 'PaymentGateway', msg: '3. authorize(amount, idempotencyKey) -> APPROVED', kind: 'call' },
    { from: 'OrderService', to: 'Client', msg: '4. return 200 OK (BookingConfirmed)', kind: 'return' },
  ],
  declined: [
    { from: 'Client', to: 'OrderService', msg: '1. checkout(orderId, seatId)', kind: 'call' },
    { from: 'OrderService', to: 'InventoryLock', msg: '2. tryLock(seatId, ttl=5m) -> true', kind: 'call' },
    { from: 'OrderService', to: 'PaymentGateway', msg: '3. authorize(amount) -> DECLINED', kind: 'error' },
    { from: 'OrderService', to: 'InventoryLock', msg: '4. releaseLock(seatId) [Compensation Rollback]', kind: 'rollback' },
    { from: 'OrderService', to: 'Client', msg: '5. return 402 Payment Required (Seat Freed)', kind: 'return' },
  ],
};

export function UmlSequenceDiagram() {
  const [branch, setBranch] = useState<'approved' | 'declined'>('approved');
  const [activeStep, setActiveStep] = useState(0);

  const steps = SEQUENCE_FLOWS[branch];
  const safeStep = Math.min(activeStep, steps.length - 1);

  const switchBranch = (next: 'approved' | 'declined') => {
    setBranch(next);
    setActiveStep(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => switchBranch('approved')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              branch === 'approved'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Alt Branch: Payment Approved
          </button>
          <button
            type="button"
            onClick={() => switchBranch('declined')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              branch === 'declined'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Alt Branch: Declined + Lock Rollback
          </button>
        </div>

        <button
          type="button"
          onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
        >
          <Play className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Step ({safeStep + 1}/{steps.length})</span>
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          {['Client', 'OrderService', 'InventoryLock', 'PaymentGateway'].map((actor) => (
            <div
              key={actor}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 py-2 px-2 font-display text-xs font-semibold text-slate-900 dark:text-slate-100 truncate"
            >
              {actor}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {steps.map((step, idx) => {
            const isCurrent = idx === safeStep;
            const isPast = idx < safeStep;
            return (
              <button
                key={step.msg}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-all flex flex-wrap items-center justify-between gap-2 ${
                  isCurrent
                    ? step.kind === 'error'
                      ? 'bg-red-50 dark:bg-red-950/60 border-red-400 dark:border-red-700'
                      : step.kind === 'rollback'
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700'
                      : 'bg-blue-50 dark:bg-blue-950/60 border-blue-500'
                    : isPast
                    ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    : 'bg-white/60 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                <span className="font-mono text-xs font-medium text-slate-900 dark:text-slate-100">
                  {step.msg}
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {step.from} &rarr; {step.to}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 9B: Interactive Order Finite State Machine                             */
/* -------------------------------------------------------------------------- */
type OrderState = 'CREATED' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
type OrderEvent = 'PAY' | 'SHIP' | 'DELIVER' | 'CANCEL' | 'REFUND';

const FSM_TRANSITIONS: Record<OrderState, Partial<Record<OrderEvent, OrderState>>> = {
  CREATED: { PAY: 'PAID', CANCEL: 'CANCELLED' },
  PAID: { SHIP: 'SHIPPED', REFUND: 'REFUNDED' },
  SHIPPED: { DELIVER: 'DELIVERED' },
  DELIVERED: { REFUND: 'REFUNDED' },
  CANCELLED: {},
  REFUNDED: {},
};

const ALL_STATES: OrderState[] = [
  'CREATED',
  'PAID',
  'SHIPPED',
  'DELIVERED',
  'CANCELLED',
  'REFUNDED',
];

const ALL_EVENTS: OrderEvent[] = ['PAY', 'SHIP', 'DELIVER', 'CANCEL', 'REFUND'];

export function UmlStateMachineDiagram() {
  const [state, setState] = useState<OrderState>('CREATED');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string }>({
    ok: true,
    text: 'Initial state: CREATED. Trigger PAY or CANCEL to advance the lifecycle.',
  });

  const handleEvent = (event: OrderEvent) => {
    const next = FSM_TRANSITIONS[state][event];
    if (!next) {
      setFeedback({
        ok: false,
        text: `Rejected IllegalTransition: cannot apply ${event} while Order is in state ${state}.`,
      });
      return;
    }
    setState(next);
    setFeedback({
      ok: true,
      text: `Transitioned cleanly: ${state} --(${event})--> ${next}.`,
    });
  };

  const reset = () => {
    setState('CREATED');
    setFeedback({
      ok: true,
      text: 'Reset to initial state: CREATED.',
    });
  };

  const allowed = FSM_TRANSITIONS[state];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {ALL_EVENTS.map((ev) => {
            const isValidNow = Boolean(allowed[ev]);
            return (
              <button
                key={ev}
                type="button"
                onClick={() => handleEvent(ev)}
                className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  isValidNow
                    ? 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {ev}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset FSM</span>
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {ALL_STATES.map((st) => {
            const isCurrent = st === state;
            const isTerminal = st === 'CANCELLED' || st === 'REFUNDED';
            return (
              <div
                key={st}
                className={`rounded-xl border px-3 py-3 text-center transition-all ${
                  isCurrent
                    ? 'bg-slate-900 dark:bg-blue-600 border-slate-900 dark:border-blue-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <p className="font-mono text-xs font-semibold">{st}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    isCurrent
                      ? 'text-sky-300 dark:text-blue-100'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {isCurrent ? 'Current' : isTerminal ? 'Terminal' : 'State'}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className={`rounded-xl border px-4 py-3 text-xs flex items-center gap-2 ${
            feedback.ok
              ? 'bg-white dark:bg-slate-900 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
              : 'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-700 text-red-800 dark:text-red-300'
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400" />
          )}
          <span className="font-mono">{feedback.text}</span>
        </div>
      </div>
    </div>
  );
}
