import { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Database,
  Globe,
  Layers,
  RotateCcw,
  Server,
  ShieldCheck,
  Smartphone,
  Monitor,
  Tv,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';

/* -------------------------------------------------------------------------- */
/* HLD 6: Layered Architecture (Strict vs Relaxed + Layer Inspector)          */
/* -------------------------------------------------------------------------- */
const LAYERS = [
  {
    id: 'presentation',
    name: 'Presentation Layer',
    tech: 'REST Controllers · GraphQL · DTOs',
    owns: 'HTTP routing, payload schema validation, auth header parsing, and response serialization.',
    forbids: 'SQL queries, pricing formulas, or direct transaction commits.',
  },
  {
    id: 'business',
    name: 'Business / Domain Layer',
    tech: 'Domain Services · Validators · Policies',
    owns: 'Core invariants, workflow orchestration, discount/tax rules, and transactional boundaries.',
    forbids: 'HTTP status codes, Servlet objects, or raw JDBC/SQL strings.',
  },
  {
    id: 'persistence',
    name: 'Persistence Layer',
    tech: 'Repositories · ORM / JDBC Mappers',
    owns: 'SQL/NoSQL queries, index-aware lookups, entity mapping, and optimistic lock retries.',
    forbids: 'UI formatting rules or cross-service HTTP orchestration.',
  },
  {
    id: 'database',
    name: 'Database Layer',
    tech: 'PostgreSQL · MySQL · Indexes',
    owns: 'Durable ACID storage, foreign-key integrity, and MVCC concurrency isolation.',
    forbids: 'Complex application-specific presentation state.',
  },
];

export function LayeredArchDiagram() {
  const [mode, setMode] = useState<'strict' | 'relaxed'>('strict');
  const [selectedId, setSelectedId] = useState('business');

  const selected = LAYERS.find((l) => l.id === selectedId) ?? LAYERS[1];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setMode('strict')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'strict'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Strict (Closed) Layers
          </button>
          <button
            type="button"
            onClick={() => setMode('relaxed')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              mode === 'relaxed'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Relaxed (Open) Read Bypass
          </button>
        </div>

        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {mode === 'strict'
            ? 'Every call passes strictly N -> N+1'
            : 'Read queries may bypass empty pass-through layers'}
        </span>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-2">
            {LAYERS.map((layer, idx) => {
              const isSelected = layer.id === selectedId;
              const isBypassed = mode === 'relaxed' && layer.id === 'business';
              return (
                <div key={layer.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(layer.id)}
                    className={`w-full text-left rounded-xl border px-4 py-3 transition-all flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-slate-900 dark:bg-blue-600 border-slate-900 dark:border-blue-500 text-white'
                        : isBypassed
                        ? 'bg-amber-50/70 dark:bg-amber-950/50 border-dashed border-amber-400 dark:border-amber-600 text-slate-800 dark:text-amber-100'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold">
                        0{idx + 1}. {layer.name}
                      </p>
                      <p
                        className={`font-mono text-[11px] mt-0.5 truncate ${
                          isSelected
                            ? 'text-slate-300 dark:text-blue-100'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {layer.tech}
                      </p>
                    </div>
                    {isBypassed && (
                      <span className="font-mono text-[10px] text-amber-800 dark:text-amber-300 shrink-0">
                        Bypassed on simple GET
                      </span>
                    )}
                  </button>
                  {idx < LAYERS.length - 1 && (
                    <div className="flex justify-center py-0.5 text-slate-400 dark:text-slate-500">
                      <ArrowDown className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <motion.div
            key={`${mode}-${selected.id}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3"
          >
            <div>
              <p className="font-mono text-[11px] text-blue-700 dark:text-blue-400">Selected Tier</p>
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                {selected.name}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Owns</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {selected.owns}
              </p>
            </div>
            <div className="space-y-1 pt-2 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">Must Avoid</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {selected.forbids}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 7: Hexagonal Architecture (Ports & Adapters Interactive Swapper)       */
/* -------------------------------------------------------------------------- */
const DRIVING_ADAPTERS = [
  { id: 'rest', name: 'REST Controller', detail: 'POST /api/transfers -> invokes TransferMoneyUseCase' },
  { id: 'kafka', name: 'Kafka Consumer', detail: 'Reads transfer.requested event -> invokes same Port' },
  { id: 'cli', name: 'Batch CLI Runner', detail: 'Nightly settlement script -> invokes same Port' },
];

const DRIVEN_ADAPTERS = [
  { id: 'postgres', name: 'PostgreSQL Adapter', detail: 'Implements AccountRepositoryPort with ACID SQL' },
  { id: 'dynamo', name: 'DynamoDB Adapter', detail: 'Implements AccountRepositoryPort via NoSQL API' },
  { id: 'inmem', name: 'In-Memory Test Double', detail: 'Zero-IO ConcurrentHashMap for 2ms unit tests' },
];

export function HexagonalArchDiagram() {
  const [drivingId, setDrivingId] = useState('rest');
  const [drivenId, setDrivenId] = useState('postgres');

  const driving = DRIVING_ADAPTERS.find((a) => a.id === drivingId) ?? DRIVING_ADAPTERS[0];
  const driven = DRIVEN_ADAPTERS.find((a) => a.id === drivenId) ?? DRIVEN_ADAPTERS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">Driving Adapter:</span>
          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {DRIVING_ADAPTERS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setDrivingId(a.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  drivingId === a.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {a.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">Driven Adapter:</span>
          <div className="inline-flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {DRIVEN_ADAPTERS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setDrivenId(a.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  drivenId === a.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {a.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <motion.div
            key={driving.id}
            initial={{ opacity: 0.5, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-3 rounded-xl border border-blue-300 dark:border-blue-700 bg-white dark:bg-slate-900 p-3.5 space-y-1"
          >
            <p className="font-mono text-[10px] text-blue-700 dark:text-blue-400">
              Inbound (Driving) Adapter
            </p>
            <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
              {driving.name}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
              {driving.detail}
            </p>
          </motion.div>

          <div className="hidden md:flex md:col-span-1 flex-col items-center text-blue-600 dark:text-blue-400">
            <ArrowRight className="w-4 h-4" />
            <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 mt-0.5">
              depends
            </span>
          </div>

          <div className="md:col-span-3 rounded-2xl border-2 border-slate-900 dark:border-blue-500 bg-slate-900 dark:bg-slate-800 text-white p-4 text-center space-y-2">
            <p className="font-mono text-[10px] text-sky-300">Pure Domain Core (Unchanged)</p>
            <p className="font-display text-sm font-semibold">TransferMoneyService</p>
            <div className="text-[11px] font-mono text-slate-300 bg-slate-800 dark:bg-slate-950 rounded-lg px-2.5 py-1.5">
              Inbound: TransferMoneyUseCase
              <br />
              Outbound: AccountRepositoryPort
            </div>
            <p className="text-[11px] text-emerald-300 font-medium">
              0 lines modified when swapping adapters
            </p>
          </div>

          <div className="hidden md:flex md:col-span-1 flex-col items-center text-blue-600 dark:text-blue-400">
            <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400 mb-0.5">
              implements
            </span>
            <ArrowRight className="w-4 h-4 rotate-180" />
          </div>

          <motion.div
            key={driven.id}
            initial={{ opacity: 0.5, x: 4 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-3 rounded-xl border border-emerald-400 dark:border-emerald-700 bg-white dark:bg-slate-900 p-3.5 space-y-1"
          >
            <p className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
              Outbound (Driven) Adapter
            </p>
            <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
              {driven.name}
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
              {driven.detail}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 8: Domain-Driven Design (Bounded Context Explorer)                     */
/* -------------------------------------------------------------------------- */
const DDD_CONTEXTS = [
  {
    id: 'sales',
    name: 'Storefront Sales Context',
    entityLabel: 'Order = Shopping Checkout',
    fields: ['cartItems[]', 'couponCode', 'discountTotal', 'customerTier'],
    invariant: 'Coupons cannot stack past 30% off; prices lock at checkout submit.',
    integration: 'Publishes OrderConfirmedEvent (Published Language)',
  },
  {
    id: 'fulfillment',
    name: 'Warehouse Fulfillment Context',
    entityLabel: 'Order = Shipment Pick-List',
    fields: ['orderRefId', 'warehouseBinIds[]', 'packageWeightKg', 'carrierRoute'],
    invariant: 'Cannot mark dispatched until every SKU bin is scanned and packed.',
    integration: 'Uses Anti-Corruption Layer (ACL) to translate upstream order payloads',
  },
  {
    id: 'billing',
    name: 'Finance & Billing Context',
    entityLabel: 'Order = Taxable Ledger Invoice',
    fields: ['invoiceId', 'taxJurisdiction', 'netAmount', 'ledgerEntries[]'],
    invariant: 'Double-entry debits and credits must sum strictly to zero.',
    integration: 'Subscribes asynchronously; owns isolated immutable Ledger DB',
  },
];

export function DddBoundedContextDiagram() {
  const [activeId, setActiveId] = useState('sales');
  const active = DDD_CONTEXTS.find((c) => c.id === activeId) ?? DDD_CONTEXTS[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {DDD_CONTEXTS.map((ctx) => {
          const isActive = ctx.id === activeId;
          return (
            <button
              key={ctx.id}
              type="button"
              onClick={() => setActiveId(ctx.id)}
              className={`text-left rounded-xl border p-3.5 transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-blue-600 border-slate-900 dark:border-blue-500 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <p className={`font-mono text-[10px] ${isActive ? 'text-sky-300 dark:text-blue-100' : 'text-slate-400 dark:text-slate-500'}`}>
                Bounded Context
              </p>
              <p className="font-display text-xs font-semibold mt-0.5">{ctx.name}</p>
              <p className={`text-[11px] mt-1 ${isActive ? 'text-slate-300 dark:text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                {ctx.entityLabel}
              </p>
            </button>
          );
        })}
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              {active.name} — {active.entityLabel}
            </p>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              Ubiquitous Language
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {active.fields.map((field) => (
              <div
                key={field}
                className="rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 font-mono text-xs text-slate-800 dark:text-slate-200 truncate"
              >
                {field}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <p className="text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Local Invariant:{' '}
              </span>
              {active.invariant}
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                Context Map:{' '}
              </span>
              {active.integration}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 9: API Gateway Pipeline Simulator                                      */
/* -------------------------------------------------------------------------- */
export function ApiGatewayPipelineDiagram() {
  const [jwtValid, setJwtValid] = useState(true);
  const [withinRateLimit, setWithinRateLimit] = useState(true);
  const [upstreamHealthy, setUpstreamHealthy] = useState(true);

  const stages = [
    {
      name: '1. TLS & WAF',
      status: 'pass' as const,
      note: 'HTTPS decrypted',
    },
    {
      name: '2. JWT AuthN',
      status: jwtValid ? ('pass' as const) : ('fail' as const),
      note: jwtValid ? 'Claims verified' : 'HTTP 401 Unauthorized',
    },
    {
      name: '3. Rate Limiter',
      status: !jwtValid
        ? ('skipped' as const)
        : withinRateLimit
        ? ('pass' as const)
        : ('fail' as const),
      note: !jwtValid
        ? 'Short-circuited'
        : withinRateLimit
        ? 'Token available'
        : 'HTTP 429 Too Many Requests',
    },
    {
      name: '4. Upstream Service',
      status:
        !jwtValid || !withinRateLimit
          ? ('skipped' as const)
          : upstreamHealthy
          ? ('pass' as const)
          : ('fail' as const),
      note:
        !jwtValid || !withinRateLimit
          ? 'Protected from load'
          : upstreamHealthy
          ? 'HTTP 200 OK'
          : 'HTTP 503 Circuit Open',
    },
  ];

  const finalResponse = !jwtValid
    ? { code: '401 Unauthorized', detail: 'Rejected at Auth filter; zero load reached Rate Limiter or backend.' }
    : !withinRateLimit
    ? { code: '429 Too Many Requests', detail: 'Rejected at Redis Token Bucket; backend stayed protected from burst.' }
    : !upstreamHealthy
    ? { code: '503 Service Unavailable', detail: 'Gateway circuit breaker tripped to prevent thread exhaustion.' }
    : { code: '200 OK', detail: 'Request validated, trace-tagged, and routed cleanly to Order Service.' };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setJwtValid((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
            jwtValid
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
              : 'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300'
          }`}
        >
          JWT Token: {jwtValid ? 'Valid' : 'Invalid'}
        </button>

        <button
          type="button"
          onClick={() => setWithinRateLimit((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
            withinRateLimit
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
              : 'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300'
          }`}
        >
          Rate Budget: {withinRateLimit ? 'Available' : 'Exhausted'}
        </button>

        <button
          type="button"
          onClick={() => setUpstreamHealthy((v) => !v)}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
            upstreamHealthy
              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300'
              : 'bg-red-50 dark:bg-red-950/60 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300'
          }`}
        >
          Upstream: {upstreamHealthy ? 'Healthy' : 'Down'}
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {stages.map((stage) => (
            <div
              key={stage.name}
              className={`rounded-xl border p-3.5 transition-colors ${
                stage.status === 'pass'
                  ? 'bg-white dark:bg-slate-900 border-emerald-500/70'
                  : stage.status === 'fail'
                  ? 'bg-red-50 dark:bg-red-950/50 border-red-400 dark:border-red-700'
                  : 'bg-slate-50 dark:bg-slate-900/50 border-dashed border-slate-300 dark:border-slate-700 opacity-75'
              }`}
            >
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                {stage.name}
              </p>
              <p
                className={`font-mono text-[11px] mt-1.5 ${
                  stage.status === 'pass'
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : stage.status === 'fail'
                    ? 'text-red-700 dark:text-red-400 font-medium'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {stage.note}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-800 dark:border-slate-700 text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono font-semibold text-sky-300">
            Gateway Response: {finalResponse.code}
          </span>
          <span className="text-slate-300">{finalResponse.detail}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 10: BFF Pattern Interactive Payload Explorer                           */
/* -------------------------------------------------------------------------- */
const BFF_CLIENTS = [
  {
    id: 'mobile',
    label: 'Mobile App (4G)',
    icon: Smartphone,
    bffName: 'Mobile BFF',
    payloadSize: '1.4 KB',
    roundTrips: '1 cellular RTT',
    services: ['Catalog (summary)', 'Pricing', 'Inventory (inStock bool)'],
    jsonPreview: '{"id":"p9","title":"Noise-Cancel Headphones","price":"$249","inStock":true,"thumb":"...webp"}',
  },
  {
    id: 'web',
    label: 'Web Storefront',
    icon: Monitor,
    bffName: 'Web BFF',
    payloadSize: '14.8 KB',
    roundTrips: '1 broadband RTT',
    services: ['Catalog (full specs)', 'Pricing + Tax', 'Reviews (top 10)', 'Recommendations'],
    jsonPreview: '{"id":"p9","specs":{...},"price":249.00,"reviews":[...10 items],"related":[...8 items]}',
  },
  {
    id: 'tv',
    label: 'Smart TV / Kiosk',
    icon: Tv,
    bffName: 'TV BFF',
    payloadSize: '0.9 KB',
    roundTrips: '1 RTT · Cached 5m',
    services: ['Catalog (4K hero poster)', 'Pricing'],
    jsonPreview: '{"id":"p9","headline":"Noise-Cancel Headphones","hero4k":"...jpg","qrCheckoutUrl":"..."}',
  },
];

export function BffPatternDiagram() {
  const [clientId, setClientId] = useState('mobile');
  const current = BFF_CLIENTS.find((c) => c.id === clientId) ?? BFF_CLIENTS[0];
  const Icon = current.icon;

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap p-1 bg-slate-100 dark:bg-slate-800 rounded-lg gap-1">
        {BFF_CLIENTS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setClientId(c.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              c.id === clientId
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <div className="md:col-span-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 space-y-1">
            <div className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                {current.label}
              </p>
            </div>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              {current.roundTrips} · {current.payloadSize}
            </p>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center text-blue-600 dark:text-blue-400">
            <ArrowRight className="w-4 h-4" />
          </div>

          <div className="md:col-span-3 rounded-xl bg-slate-900 dark:bg-blue-600 text-white p-3.5 space-y-1">
            <p className="font-mono text-[10px] text-sky-300 dark:text-blue-100">
              Dedicated Aggregator
            </p>
            <p className="font-display text-sm font-semibold">{current.bffName}</p>
            <p className="text-[11px] text-slate-300 dark:text-blue-100">
              Parallel fan-out &amp; payload pruning
            </p>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center text-blue-600 dark:text-blue-400">
            <ArrowRight className="w-4 h-4" />
          </div>

          <div className="md:col-span-3 space-y-1.5">
            {current.services.map((svc) => (
              <div
                key={svc}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {svc}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-slate-900 dark:bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-xs px-3.5 py-2.5 overflow-x-auto">
          {current.jsonPreview}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 11: Functional vs Non-Functional Architecture Mapper                   */
/* -------------------------------------------------------------------------- */
const NFR_TOGGLES = [
  {
    id: 'latency',
    label: 'P99 Latency < 50ms',
    components: ['Edge CDN', 'Redis Cluster'],
    explanation: 'Serve static/hot reads from Edge PoPs and in-memory RAM instead of disk seeks.',
  },
  {
    id: 'consistency',
    label: 'Strong Consistency (Payments)',
    components: ['ACID Primary SQL', 'Idempotency Keys'],
    explanation: 'Route writes to single linearizable leader with strict isolation and deduplication.',
  },
  {
    id: 'reads',
    label: '100:1 Read-Heavy Scale',
    components: ['Redis Cluster', 'Read Replicas'],
    explanation: 'Offload read queries to horizontally scaled replicas and cache-aside layers.',
  },
  {
    id: 'availability',
    label: '99.99% Availability',
    components: ['Multi-AZ Load Balancer', 'Automated Failover'],
    explanation: 'Eliminate every single point of failure across independent availability zones.',
  },
];

const ARCH_BLOCKS = [
  { name: 'Edge CDN', icon: Globe },
  { name: 'Multi-AZ Load Balancer', icon: Layers },
  { name: 'Redis Cluster', icon: Zap },
  { name: 'ACID Primary SQL', icon: Database },
  { name: 'Read Replicas', icon: Server },
  { name: 'Idempotency Keys', icon: ShieldCheck },
  { name: 'Automated Failover', icon: CheckCircle2 },
];

export function FunctionalNonFunctionalDiagram() {
  const [activeNfrs, setActiveNfrs] = useState<string[]>(['latency', 'availability']);

  const toggleNfr = (id: string) => {
    setActiveNfrs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedObjects = NFR_TOGGLES.filter((n) => activeNfrs.includes(n.id));
  const highlightedBlocks = new Set(selectedObjects.flatMap((n) => n.components));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {NFR_TOGGLES.map((nfr) => {
          const isOn = activeNfrs.includes(nfr.id);
          return (
            <button
              key={nfr.id}
              type="button"
              onClick={() => toggleNfr(nfr.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                isOn
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {nfr.label}
            </button>
          );
        })}
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {ARCH_BLOCKS.map((block) => {
            const Icon = block.icon;
            const active = highlightedBlocks.has(block.name);
            return (
              <div
                key={block.name}
                className={`rounded-xl border p-3 transition-all flex items-center gap-2.5 ${
                  active
                    ? 'bg-white dark:bg-slate-900 border-blue-500 shadow-sm text-slate-900 dark:text-slate-100'
                    : 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-600'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400 dark:text-slate-600'
                  }`}
                />
                <span className="font-display text-xs font-semibold leading-tight">
                  {block.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
          {selectedObjects.length === 0 ? (
            <p>Toggle one or more Non-Functional Requirements above to see which architecture layers they demand.</p>
          ) : (
            selectedObjects.map((n) => (
              <p key={n.id}>
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {n.label}:{' '}
                </span>
                {n.explanation}
              </p>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 12: Live Back-of-the-Envelope Capacity Estimator                       */
/* -------------------------------------------------------------------------- */
export function BackOfEnvelopeDiagram() {
  const [dauMillions, setDauMillions] = useState(10);
  const [readsPerUser, setReadsPerUser] = useState(20);
  const [writesPerUser, setWritesPerUser] = useState(2);
  const [payloadKb, setPayloadKb] = useState(2);

  const dau = dauMillions * 1_000_000;
  const avgReadQps = Math.round((dau * readsPerUser) / 86_400);
  const peakReadQps = avgReadQps * 3;
  const avgWriteQps = Math.round((dau * writesPerUser) / 86_400);
  const dailyWriteGb = (dau * writesPerUser * payloadKb) / 1_000_000;
  const fiveYearReplicatedTb = (dailyWriteGb * 365 * 5 * 3) / 1000;
  const cacheRamGb = ((dau * readsPerUser * payloadKb) / 1_000_000) * 0.2;
  const egressMbps = (peakReadQps * payloadKb * 8) / 1000;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <label className="space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">DAU</span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {dauMillions}M users
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={100}
            value={dauMillions}
            onChange={(e) => setDauMillions(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">Reads / User / Day</span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {readsPerUser}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={60}
            value={readsPerUser}
            onChange={(e) => setReadsPerUser(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">Writes / User / Day</span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {writesPerUser}
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={writesPerUser}
            onChange={(e) => setWritesPerUser(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">Avg Record Size</span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {payloadKb} KB
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={payloadKb}
            onChange={(e) => setPayloadKb(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            { label: 'Average Read QPS', value: avgReadQps.toLocaleString() + ' req/s', sub: 'DAU × Reads ÷ 86,400' },
            { label: 'Peak Read QPS (3x)', value: peakReadQps.toLocaleString() + ' req/s', sub: 'Diurnal burst headroom' },
            { label: 'Average Write QPS', value: avgWriteQps.toLocaleString() + ' req/s', sub: 'DAU × Writes ÷ 86,400' },
            { label: '5-Yr Storage (3x Rep)', value: fiveYearReplicatedTb.toFixed(1) + ' TB', sub: `${dailyWriteGb.toFixed(1)} GB/day raw writes` },
            { label: 'Hot Cache RAM (20%)', value: cacheRamGb.toFixed(1) + ' GB', sub: '80/20 Pareto rule estimate' },
            { label: 'Peak Read Egress', value: egressMbps.toFixed(0) + ' Mbps', sub: 'Network bandwidth ceiling' },
          ].map((metric) => (
            <div
              key={metric.label}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</p>
              <p className="font-mono text-lg font-semibold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
                {metric.value}
              </p>
              <p className="font-mono text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                {metric.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 13A: Tail Latency Fan-Out Amplification Simulator                      */
/* -------------------------------------------------------------------------- */
export function TailLatencyDiagram() {
  const [fanOut, setFanOut] = useState(25);
  const [singleSlowPct, setSingleSlowPct] = useState(1);

  const p = singleSlowPct / 100;
  const userSlowProb = (1 - Math.pow(1 - p, fanOut)) * 100;
  const severity =
    userSlowProb >= 35 ? 'Critical Amplification' : userSlowProb >= 15 ? 'Elevated Tail Risk' : 'Controlled';

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Parallel Backend Fan-Out (N)
            </span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {fanOut} services
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={100}
            value={fanOut}
            onChange={(e) => setFanOut(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="space-y-1.5 block">
          <div className="flex justify-between text-xs">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Per-Service Slow Rate (p)
            </span>
            <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {singleSlowPct.toFixed(1)}% (P{(100 - singleSlowPct).toFixed(1)})
            </span>
          </div>
          <input
            type="range"
            min={0.5}
            max={5}
            step={0.5}
            value={singleSlowPct}
            onChange={(e) => setSingleSlowPct(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Probability User Sees Slow Response: <code className="font-mono">1 - (1 - p)^N</code>
            </p>
            <p className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1 tabular-nums">
              {userSlowProb.toFixed(1)}%
            </p>
          </div>
          <span
            className={`text-xs font-medium inline-flex items-center gap-1.5 ${
              userSlowProb >= 35
                ? 'text-red-700 dark:text-red-400'
                : userSlowProb >= 15
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {userSlowProb >= 15 ? (
              <AlertTriangle className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
            <span>{severity}</span>
          </span>
        </div>

        <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            animate={{ width: `${Math.min(100, userSlowProb)}%` }}
            transition={{ duration: 0.18 }}
            className={`h-full rounded-full ${
              userSlowProb >= 35
                ? 'bg-red-500'
                : userSlowProb >= 15
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
          />
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400">
          With {fanOut} parallel child calls each slow {singleSlowPct}% of the time, roughly{' '}
          <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {Math.round(userSlowProb)} out of every 100
          </span>{' '}
          user page loads will wait on at least one straggler unless you apply Hedged Requests, caching, or partial timeouts.
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 13B: Latency Numbers Visual Reference Scale                            */
/* -------------------------------------------------------------------------- */
const LATENCY_BENCHMARKS = [
  { op: 'L1 CPU Cache Reference', time: '0.5 ns', widthPct: 4 },
  { op: 'Main Memory (RAM) Reference', time: '100 ns', widthPct: 12 },
  { op: 'Redis In-Memory Get (Same AZ)', time: '0.3 ms', widthPct: 30 },
  { op: 'NVMe SSD Random Read', time: '0.1 – 1 ms', widthPct: 38 },
  { op: 'Same-Datacenter Network RTT', time: '0.5 ms', widthPct: 42 },
  { op: 'HDD Mechanical Disk Seek', time: '10 ms', widthPct: 68 },
  { op: 'Packet US-West <-> Europe RTT', time: '150 ms', widthPct: 100 },
];

export function LatencyNumbersVisualDiagram() {
  return (
    <div className="space-y-2.5">
      {LATENCY_BENCHMARKS.map((row) => (
        <div
          key={row.op}
          className="grid grid-cols-12 items-center gap-3 text-xs py-1"
        >
          <div className="col-span-5 sm:col-span-4 font-medium text-slate-800 dark:text-slate-200 truncate">
            {row.op}
          </div>
          <div className="col-span-4 sm:col-span-6 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              style={{ width: `${row.widthPct}%` }}
              className={`h-full rounded-full ${
                row.widthPct >= 65
                  ? 'bg-amber-500'
                  : row.widthPct >= 30
                  ? 'bg-blue-600 dark:bg-blue-500'
                  : 'bg-emerald-600 dark:bg-emerald-500'
              }`}
            />
          </div>
          <div className="col-span-3 sm:col-span-2 text-right font-mono text-slate-700 dark:text-slate-300 tabular-nums">
            {row.time}
          </div>
        </div>
      ))}
      <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
        Logarithmic visual scale: a cross-continent network round-trip (150ms) is 1,500,000x slower than a RAM lookup.
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 14: SPOF Elimination & Availability Calculator                         */
/* -------------------------------------------------------------------------- */
const SPOF_TIERS = [
  { id: 'lb', name: 'Load Balancer', singleLabel: 'Single Nginx Box (SPOF)', redundantLabel: 'Active-Passive Multi-AZ LB' },
  { id: 'app', name: 'App Servers', singleLabel: '1 Stateless Instance (SPOF)', redundantLabel: 'Auto-Scaled Fleet (3+ AZs)' },
  { id: 'cache', name: 'Cache Tier', singleLabel: 'Single Redis Node (SPOF)', redundantLabel: 'Redis Cluster + Sentinel' },
  { id: 'db', name: 'Primary Database', singleLabel: 'Unreplicated Primary (SPOF)', redundantLabel: 'Multi-AZ Leader + Replicas' },
];

export function SpofBottlenecksDiagram() {
  const [hardened, setHardened] = useState<Record<string, boolean>>({
    lb: false,
    app: true,
    cache: false,
    db: false,
  });

  const toggleTier = (id: string) => {
    setHardened((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalAvailability = SPOF_TIERS.reduce((acc, tier) => {
    const tierAvail = hardened[tier.id] ? 0.9999 : 0.99;
    return acc * tierAvail;
  }, 1.0);

  const pct = (totalAvailability * 100).toFixed(3);
  const annualDowntimeHours = (1 - totalAvailability) * 8760;
  const spofCount = SPOF_TIERS.filter((t) => !hardened[t.id]).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3 font-mono tabular-nums">
          <span className="text-slate-900 dark:text-slate-100 font-semibold">
            Composite Availability: {pct}%
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
          <span className="text-slate-600 dark:text-slate-400">
            Est. Downtime:{' '}
            {annualDowntimeHours < 1
              ? `${(annualDowntimeHours * 60).toFixed(0)} min/yr`
              : `${annualDowntimeHours.toFixed(1)} hrs/yr`}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setHardened({ lb: true, app: true, cache: true, db: true })
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-900 dark:bg-blue-600 text-white hover:bg-slate-800 dark:hover:bg-blue-500 transition-colors whitespace-nowrap"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Harden All Tiers</span>
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SPOF_TIERS.map((tier) => {
            const isSafe = hardened[tier.id];
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => toggleTier(tier.id)}
                className={`text-left rounded-xl border p-3.5 transition-all ${
                  isSafe
                    ? 'bg-white dark:bg-slate-900 border-emerald-500/70 hover:border-emerald-600'
                    : 'bg-red-50/70 dark:bg-red-950/50 border-red-300 dark:border-red-800 hover:border-red-400'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {tier.name}
                  </p>
                  {isSafe ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                  )}
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1.5 leading-snug">
                  {isSafe ? tier.redundantLabel : tier.singleLabel}
                </p>
                <p
                  className={`font-mono text-[10px] mt-2 ${
                    isSafe
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-700 dark:text-red-400 font-medium'
                  }`}
                >
                  {isSafe ? '99.99% (Redundant)' : '99.0% (SPOF Risk)'}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-slate-800">
          <span>
            {spofCount === 0
              ? 'Zero SPOFs remaining! Every tier can survive a node or availability-zone crash.'
              : `${spofCount} tier(s) still contain a Single Point of Failure. Click any red card to add redundancy.`}
          </span>
          {spofCount === 0 && (
            <button
              type="button"
              onClick={() => setHardened({ lb: false, app: false, cache: false, db: false })}
              className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 shrink-0 ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
