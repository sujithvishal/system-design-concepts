import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Send,
  Pause,
  Users,
  Layers,
  ArrowRight,
  Lock,
  Cpu,
  GitBranch,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LessonDiagramId } from '../types/lesson';
import {
  LayeredArchDiagram,
  HexagonalArchDiagram,
  DddBoundedContextDiagram,
  ApiGatewayPipelineDiagram,
  BffPatternDiagram,
  FunctionalNonFunctionalDiagram,
  BackOfEnvelopeDiagram,
  TailLatencyDiagram,
  LatencyNumbersVisualDiagram,
  SpofBottlenecksDiagram,
} from './diagrams/HldUnit1Diagrams';
import {
  ClassRelationshipsDiagram,
  InterfacesAbstractDiagram,
  UmlClassCardinalityDiagram,
  UmlSequenceDiagram,
  UmlStateMachineDiagram,
} from './diagrams/LldUnit2Diagrams';

interface TopicDiagramProps {
  diagramId: LessonDiagramId;
}

export function TopicDiagram({ diagramId }: TopicDiagramProps) {
  switch (diagramId) {
    case 'hld-monolith-microservices':
      return <MonolithVsMicroservicesDiagram />;
    case 'hld-distributed-systems-arch':
      return <DistributedQuorumDiagram />;
    case 'hld-client-server':
      return <ClientServerLifecycleDiagram />;
    case 'hld-soa':
      return <SoaVisualDiagram />;
    case 'hld-event-driven':
      return <EventDrivenDiagram />;
    case 'hld-layered-arch':
      return <LayeredArchDiagram />;
    case 'hld-hexagonal-arch':
      return <HexagonalArchDiagram />;
    case 'hld-ddd':
      return <DddBoundedContextDiagram />;
    case 'hld-api-gateway-pattern':
      return <ApiGatewayPipelineDiagram />;
    case 'hld-bff-pattern':
      return <BffPatternDiagram />;
    case 'hld-functional-non-functional':
      return <FunctionalNonFunctionalDiagram />;
    case 'hld-back-of-envelope':
      return <BackOfEnvelopeDiagram />;
    case 'hld-tail-latency':
      return <TailLatencyDiagram />;
    case 'hld-tail-latency-numbers':
      return <LatencyNumbersVisualDiagram />;
    case 'hld-spof-bottlenecks':
      return <SpofBottlenecksDiagram />;
    case 'lld-vs-hld':
      return <LldVsHldZoomDiagram />;
    case 'lld-framework':
      return <LldFrameworkDiagram />;
    case 'lld-requirements-actors':
      return <RequirementsActorsVisualDiagram />;
    case 'lld-domain-modeling':
      return <DomainModelingDiagram />;
    case 'lld-oop-pillars':
      return <OopPillarsDiagram />;
    case 'lld-class-relationships':
      return <ClassRelationshipsDiagram />;
    case 'lld-interfaces-abstract':
      return <InterfacesAbstractDiagram />;
    case 'lld-uml-class':
      return <UmlClassCardinalityDiagram />;
    case 'lld-uml-sequence':
      return <UmlSequenceDiagram />;
    case 'lld-uml-state-machine':
      return <UmlStateMachineDiagram />;
  }
}

/* -------------------------------------------------------------------------- */
/* HLD 1: Monolithic vs Microservices (Interactive Blast-Radius Simulator)    */
/* -------------------------------------------------------------------------- */
function MonolithVsMicroservicesDiagram() {
  const [arch, setArch] = useState<'monolith' | 'microservices'>('monolith');
  const [paymentsCrashed, setPaymentsCrashed] = useState(false);

  const monolithDown = arch === 'monolith' && paymentsCrashed;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => setArch('monolith')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              arch === 'monolith'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Monolithic Deployment
          </button>
          <button
            type="button"
            onClick={() => setArch('microservices')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              arch === 'microservices'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            Microservices Topology
          </button>
        </div>

        <button
          type="button"
          onClick={() => setPaymentsCrashed((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
            paymentsCrashed
              ? 'bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 hover:bg-red-100/70 dark:hover:bg-red-950'
              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
          }`}
        >
          {paymentsCrashed ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Recover Payments</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span>Simulate Payments Crash</span>
            </>
          )}
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        {arch === 'monolith' ? (
          <div className="max-w-2xl mx-auto space-y-4">
            <div
              className={`rounded-xl border-2 p-5 transition-colors ${
                monolithDown
                  ? 'bg-red-50/70 dark:bg-red-950/40 border-red-400 dark:border-red-700'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div>
                  <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Single Application Process (JVM / Container)
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    All modules share memory, thread pool, and release cycle
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    monolithDown
                      ? 'text-red-700 dark:text-red-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {monolithDown ? (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Process Outage</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Healthy</span>
                    </>
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { name: 'Users Module', desc: 'Auth & profiles' },
                  { name: 'Orders Module', desc: 'Cart & fulfillment' },
                  { name: 'Payments Module', desc: 'Card capture' },
                ].map((mod) => (
                  <div
                    key={mod.name}
                    className={`rounded-lg border p-3 ${
                      monolithDown
                        ? 'bg-white/90 dark:bg-slate-900/90 border-red-300 dark:border-red-800'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {mod.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {mod.desc}
                    </p>
                    <p
                      className={`font-mono text-[11px] mt-2 ${
                        monolithDown
                          ? 'text-red-700 dark:text-red-400 font-medium'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {monolithDown ? 'UNAVAILABLE (OOM)' : 'SERVING'}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-px h-6 bg-slate-300 dark:bg-slate-700" />
            </div>

            <div className="max-w-xs mx-auto rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 flex items-center gap-3">
              <Database className="w-5 h-5 text-slate-700 dark:text-slate-300 shrink-0" />
              <div>
                <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Single Shared Relational DB
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Native ACID joins across all tables
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="max-w-md mx-auto rounded-xl border border-slate-800 dark:border-blue-500 bg-slate-900 dark:bg-blue-600 text-white px-4 py-3 text-center">
              <p className="font-display text-xs font-semibold">API Gateway &amp; Circuit Breakers</p>
              <p className="text-[11px] text-slate-300 dark:text-blue-100 mt-0.5">
                Routes requests independently and isolates failing upstreams
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'Users Service', db: 'Users DB', scale: '2 replicas', crashed: false },
                { name: 'Orders Service', db: 'Orders DB', scale: '6 replicas', crashed: false },
                {
                  name: 'Payments Service',
                  db: 'Payments Ledger DB',
                  scale: '4 replicas',
                  crashed: paymentsCrashed,
                },
              ].map((svc) => (
                <div key={svc.name} className="space-y-2.5">
                  <div
                    className={`rounded-xl border p-4 transition-colors ${
                      svc.crashed
                        ? 'bg-red-50 dark:bg-red-950/50 border-red-400 dark:border-red-700'
                        : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {svc.name}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          svc.crashed
                            ? 'text-red-700 dark:text-red-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        {svc.crashed ? (
                          <>
                            <AlertTriangle className="w-3 h-3" />
                            <span>Isolated</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Healthy</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1.5">
                      {svc.crashed ? 'Circuit OPEN · Fallback queued' : `Auto-scaled · ${svc.scale}`}
                    </p>
                  </div>

                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
                    <span className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
                      {svc.db}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 pt-3.5 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
          {paymentsCrashed
            ? arch === 'monolith'
              ? 'Impact: A fatal crash in Payments brought down Users and Orders because they share a single process.'
              : 'Impact: Users and Orders continue serving traffic normally while Payments fails gracefully behind a circuit breaker.'
            : 'All services operational. Trigger a simulated Payments crash to observe blast-radius containment.'}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 2: Distributed Systems (Interactive Quorum & Node Failure Simulator)   */
/* -------------------------------------------------------------------------- */
function DistributedQuorumDiagram() {
  const [nodes, setNodes] = useState([
    { id: 'node-a', name: 'Node A (US-East)', role: 'Leader', online: true },
    { id: 'node-b', name: 'Node B (US-West)', role: 'Follower', online: true },
    { id: 'node-c', name: 'Node C (EU-West)', role: 'Follower', online: true },
  ]);

  const onlineCount = nodes.filter((n) => n.online).length;
  const hasQuorum = onlineCount >= 2;

  const toggleNode = (id: string) => {
    setNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, online: !n.online } : n))
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
          Replication Factor N = 3 · Write Quorum W = 2 · Online = {onlineCount}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 font-medium ${
            hasQuorum ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
          }`}
        >
          {hasQuorum ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Quorum Met — Writes Accepted</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4" />
              <span>Quorum Lost — Writes Rejected to Protect Consistency</span>
            </>
          )}
        </span>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="max-w-sm mx-auto rounded-xl bg-slate-900 dark:bg-blue-600 text-white p-3.5 text-center">
          <p className="font-display text-xs font-semibold">Write Coordinator</p>
          <p className="font-mono text-[11px] text-slate-300 dark:text-blue-100 mt-0.5">
            PUT key=&quot;order:42&quot; · requires {'>='} 2 ACKs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {nodes.map((node) => (
            <button
              key={node.id}
              type="button"
              onClick={() => toggleNode(node.id)}
              className={`text-left rounded-xl border p-4 transition-all ${
                node.online
                  ? 'bg-white dark:bg-slate-900 border-emerald-500/70 hover:border-emerald-600'
                  : 'bg-red-50/70 dark:bg-red-950/50 border-red-300 dark:border-red-800 hover:border-red-400'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <Server className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                  {node.name}
                </span>
              </div>
              <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-2">
                Role: {node.role}
              </p>
              <p
                className={`mt-2 text-xs font-medium inline-flex items-center gap-1 ${
                  node.online
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-red-700 dark:text-red-400'
                }`}
              >
                {node.online ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Online (ACK)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Offline (Timeout)</span>
                  </>
                )}
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-2">
                Click to {node.online ? 'simulate crash' : 'restore node'}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 3: Client-Server Request-Response Lifecycle (Interactive Stepper)      */
/* -------------------------------------------------------------------------- */
const LIFECYCLE_STEPS = [
  {
    step: 1,
    title: 'DNS Lookup',
    active: 'dns',
    detail: 'Browser resolves api.archcraft.io into an IP address (203.0.113.14) via recursive DNS resolver.',
    packet: 'DNS A? api.archcraft.io -> 203.0.113.14',
  },
  {
    step: 2,
    title: 'TCP & TLS Handshake',
    active: 'client-server',
    detail: 'Client establishes a reliable TCP connection and negotiates TLS 1.3 encryption keys with the server.',
    packet: 'SYN -> SYN-ACK -> ACK · TLS 1.3 Cipher Agreed',
  },
  {
    step: 3,
    title: 'HTTP Request',
    active: 'server',
    detail: 'Client sends a stateless GET request carrying headers, authorization token, and accepted content type.',
    packet: 'GET /api/v1/orders/42 HTTP/2 · Authorization: Bearer ...',
  },
  {
    step: 4,
    title: 'Business Logic & DB Query',
    active: 'db',
    detail: 'Application server validates permissions, runs domain logic, and queries the relational database.',
    packet: 'SELECT id, status, total FROM orders WHERE id = 42',
  },
  {
    step: 5,
    title: 'HTTP Response',
    active: 'client',
    detail: 'Server serializes the DTO into JSON with HTTP 200 OK; client parses and renders the UI.',
    packet: 'HTTP/2 200 OK · {"id":42,"status":"CONFIRMED"}',
  },
];

function ClientServerLifecycleDiagram() {
  const [stepIndex, setStepIndex] = useState(0);
  const current = LIFECYCLE_STEPS[stepIndex];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {LIFECYCLE_STEPS.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setStepIndex(idx)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                idx === stepIndex
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700'
              }`}
            >
              {s.step}. {s.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setStepIndex((prev) => (prev + 1) % LIFECYCLE_STEPS.length)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap"
        >
          <Play className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
          <span>Next Step</span>
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
          {[
            { id: 'client', label: 'Client (Browser / App)', sub: 'UI & Request Initiator' },
            { id: 'dns', label: 'DNS Resolver', sub: 'Name -> IP Resolution' },
            { id: 'server', label: 'Stateless App Server', sub: 'Auth & Business Logic' },
            { id: 'db', label: 'Primary Database', sub: 'Durable System of Record' },
          ].map((node) => {
            const highlighted =
              current.active === node.id ||
              (current.active === 'client-server' &&
                (node.id === 'client' || node.id === 'server'));

            return (
              <div
                key={node.id}
                className={`rounded-xl border p-3.5 transition-all ${
                  highlighted
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
                }`}
              >
                <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {node.label}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{node.sub}</p>
              </div>
            );
          })}
        </div>

        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Step {current.step}: {current.title}
            </p>
            <code className="font-mono text-xs text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/15 px-2.5 py-1 rounded">
              {current.packet}
            </code>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {current.detail}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 4: Service-Oriented Architecture (Clean Visual Schematic)              */
/* -------------------------------------------------------------------------- */
function SoaVisualDiagram() {
  return (
    <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
        {['Web Portal (REST)', 'Partner B2B Gateway (SOAP)', 'Internal ERP Desktop'].map(
          (consumer) => (
            <div
              key={consumer}
              className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-center"
            >
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                {consumer}
              </p>
            </div>
          )
        )}
      </div>

      <div className="rounded-xl border-2 border-slate-800 dark:border-blue-500 bg-slate-900 dark:bg-slate-800 text-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-display text-sm font-semibold">
              Enterprise Service Bus (ESB)
            </p>
            <p className="text-xs text-slate-300 mt-0.5">
              Centralized message routing, XML/JSON transformation, protocol mediation &amp; WS-Security
            </p>
          </div>
          <span className="font-mono text-xs text-sky-300">
            Service Registry &amp; Contract Governance
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {[
          { name: 'Customer Service', proto: 'SOAP / WSDL' },
          { name: 'Billing & Ledger', proto: 'JMS / XML' },
          { name: 'Inventory Service', proto: 'REST / JSON' },
          { name: 'Legacy Mainframe', proto: 'Adapter Bridge' },
        ].map((svc) => (
          <div
            key={svc.name}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5"
          >
            <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
              {svc.name}
            </p>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              {svc.proto}
            </p>
          </div>
        ))}
      </div>

      <div className="max-w-lg mx-auto rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 flex items-center justify-center gap-3">
        <Database className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0" />
        <p className="text-xs text-slate-700 dark:text-slate-300">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            Shared Enterprise Database
          </span>{' '}
          — common relational schema often accessed across SOA services
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* HLD 5: Event-Driven Architecture (Interactive Event Fan-Out & Buffer)      */
/* -------------------------------------------------------------------------- */
function EventDrivenDiagram() {
  const [emittedCount, setEmittedCount] = useState(1);
  const [analyticsPaused, setAnalyticsPaused] = useState(false);
  const [analyticsLag, setAnalyticsLag] = useState(0);
  const [processedCount, setProcessedCount] = useState({
    inventory: 1,
    email: 1,
    analytics: 1,
  });

  const emitEvent = () => {
    setEmittedCount((c) => c + 1);
    setProcessedCount((prev) => ({
      inventory: prev.inventory + 1,
      email: prev.email + 1,
      analytics: analyticsPaused ? prev.analytics : prev.analytics + 1,
    }));
    if (analyticsPaused) {
      setAnalyticsLag((lag) => lag + 1);
    }
  };

  const toggleAnalytics = () => {
    if (analyticsPaused) {
      setProcessedCount((prev) => ({
        ...prev,
        analytics: prev.analytics + analyticsLag,
      }));
      setAnalyticsLag(0);
      setAnalyticsPaused(false);
    } else {
      setAnalyticsPaused(true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={emitEvent}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Emit OrderPlaced Event</span>
          </button>

          <button
            type="button"
            onClick={toggleAnalytics}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
              analyticsPaused
                ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {analyticsPaused ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Resume Analytics ({analyticsLag} buffered)</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause Analytics Consumer</span>
              </>
            )}
          </button>
        </div>

        <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          Total Events Published: {emittedCount}
        </span>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-4">
            <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">Producer</p>
            <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
              Order Service
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Publishes immutable event &amp; returns HTTP 202 immediately
            </p>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center text-slate-400 dark:text-slate-500">
            <ArrowRight className="w-5 h-5" />
          </div>

          <div className="md:col-span-4 rounded-xl bg-slate-900 dark:bg-slate-800 border border-slate-800 dark:border-slate-700 text-white p-4 space-y-2">
            <p className="font-mono text-[10px] text-sky-300">Event Broker (Kafka Topic)</p>
            <p className="font-display text-sm font-semibold">orders.placed</p>
            <div className="font-mono text-[11px] bg-slate-800 dark:bg-slate-950 rounded-md px-2.5 py-1.5 text-slate-200 tabular-nums">
              Offset #{emittedCount} · Partition Key: orderId
            </div>
          </div>

          <div className="hidden md:flex md:col-span-1 justify-center text-slate-400 dark:text-slate-500">
            <ArrowRight className="w-5 h-5" />
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="rounded-lg border border-emerald-500/60 bg-white dark:bg-slate-900 p-3">
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                Inventory Consumer
              </p>
              <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                Processed: {processedCount.inventory} · Up to date
              </p>
            </div>

            <div className="rounded-lg border border-emerald-500/60 bg-white dark:bg-slate-900 p-3">
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                Notification Consumer
              </p>
              <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                Processed: {processedCount.email} · Up to date
              </p>
            </div>

            <div
              className={`rounded-lg border p-3 transition-colors ${
                analyticsPaused
                  ? 'border-amber-400 dark:border-amber-600 bg-amber-50/70 dark:bg-amber-950/50'
                  : 'border-emerald-500/60 bg-white dark:bg-slate-900'
              }`}
            >
              <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                Analytics Consumer
              </p>
              <p
                className={`font-mono text-[11px] mt-0.5 tabular-nums ${
                  analyticsPaused
                    ? 'text-amber-800 dark:text-amber-300 font-medium'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {analyticsPaused
                  ? `Paused · ${analyticsLag} events safely queued`
                  : `Processed: ${processedCount.analytics} · Up to date`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 1: LLD vs HLD Interactive Macro/Micro Zoom                             */
/* -------------------------------------------------------------------------- */
function LldVsHldZoomDiagram() {
  const [zoom, setZoom] = useState<'hld' | 'lld'>('lld');

  return (
    <div className="space-y-4">
      <div className="inline-flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
        <button
          type="button"
          onClick={() => setZoom('hld')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            zoom === 'hld'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          Macro View (HLD)
        </button>
        <button
          type="button"
          onClick={() => setZoom('lld')}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
            zoom === 'lld'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
        >
          Micro View (LLD Inside Booking Service)
        </button>
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        {zoom === 'hld' ? (
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
            {[
              { title: 'Clients', detail: 'Web & Mobile Apps' },
              { title: 'Load Balancer', detail: 'L7 Routing + TLS' },
              { title: 'Booking Service', detail: 'Click Micro View to zoom in', highlight: true },
              { title: 'Redis + Postgres', detail: 'Distributed Locks & ACID' },
            ].map((item) => (
              <div
                key={item.title}
                onClick={item.highlight ? () => setZoom('lld') : undefined}
                className={`rounded-xl border p-4 ${
                  item.highlight
                    ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 cursor-pointer hover:bg-blue-100/60 dark:hover:bg-blue-900/60 transition-colors'
                    : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700'
                }`}
              >
                <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {item.title}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-blue-700 dark:text-blue-400">
                Zoomed Inside: BookingService
              </span>
              <span className="font-mono">UML Class &amp; Interface Collaboration</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  stereotype: 'Class',
                  name: 'BookingController',
                  members: ['+ bookSeat(req)', '+ cancelBooking(id)'],
                },
                {
                  stereotype: 'Interface',
                  name: 'SeatLockManager',
                  members: ['+ tryLock(show, seat, user)', '+ release(show, seat)'],
                },
                {
                  stereotype: 'Interface (Strategy)',
                  name: 'PaymentStrategy',
                  members: ['+ pay(userId, amount)', 'Impl: CardPay, UpiPay'],
                },
              ].map((cls) => (
                <div
                  key={cls.name}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden"
                >
                  <div className="px-3.5 py-2 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                    <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      &laquo;{cls.stereotype}&raquo;
                    </p>
                    <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {cls.name}
                    </p>
                  </div>
                  <div className="px-3.5 py-2.5 space-y-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                    {cls.members.map((m) => (
                      <p key={m}>{m}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 2: 5-Stage LLD Interview Framework (Interactive Stage Selector)        */
/* -------------------------------------------------------------------------- */
const LLD_STAGES = [
  {
    num: '01',
    title: 'Clarify Scope',
    time: '5 min',
    deliverable: '5–6 crisp functional requirements + explicit non-goals (e.g., concurrency, single vs. multi-floor).',
    example: 'Ask: "Should multiple entry gates allocate spots concurrently? Do we need pluggable pricing rules?"',
  },
  {
    num: '02',
    title: 'Core Entities',
    time: '8 min',
    deliverable: 'Identify primary nouns (Entities, Enums, Value Objects) and discard irrelevant boilerplate.',
    example: 'ParkingLot, Floor, ParkingSpot, Vehicle, Ticket, PaymentReceipt.',
  },
  {
    num: '03',
    title: 'Class & UML Design',
    time: '10 min',
    deliverable: 'Map cardinality (1:N composition vs. association) and clean public service APIs.',
    example: 'ParkingLot composes Floors; Ticket references ParkingSpot and Vehicle.',
  },
  {
    num: '04',
    title: 'Patterns & Concurrency',
    time: '12 min',
    deliverable: 'Apply Strategy/Factory/State where extensibility is needed and guard shared mutable state with locks.',
    example: 'SpotAllocationStrategy + PricingStrategy + ReentrantLock per spot or floor.',
  },
  {
    num: '05',
    title: 'Clean Java Code',
    time: '10 min',
    deliverable: 'Implement core workflow methods with validation, immutability, and edge-case tests.',
    example: 'Focus on parkVehicle() and exitVehicle() end-to-end before auxiliary helpers.',
  },
];

function LldFrameworkDiagram() {
  const [selected, setSelected] = useState(0);
  const stage = LLD_STAGES[selected];

  return (
    <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {LLD_STAGES.map((item, idx) => {
          const isActive = idx === selected;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => setSelected(idx)}
              className={`text-left rounded-xl border p-3 transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-blue-600 border-slate-900 dark:border-blue-500 text-white'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between gap-1 font-mono text-[11px]">
                <span className={isActive ? 'text-sky-300 dark:text-blue-100' : 'text-slate-400 dark:text-slate-500'}>
                  {item.num}
                </span>
                <span className={isActive ? 'text-slate-300 dark:text-blue-100' : 'text-slate-500 dark:text-slate-400'}>
                  {item.time}
                </span>
              </div>
              <p className="font-display text-xs font-semibold mt-1.5">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>

      <motion.div
        key={stage.num}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.16 }}
        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 space-y-2"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
            Stage {stage.num}: {stage.title}
          </p>
          <span className="font-mono text-xs text-blue-700 dark:text-blue-400 tabular-nums">
            Target budget: {stage.time}
          </span>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {stage.deliverable}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
          Example: {stage.example}
        </p>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 3: Requirement Gathering, Actors & Use Cases (Clean Visual Diagram)    */
/* -------------------------------------------------------------------------- */
function RequirementsActorsVisualDiagram() {
  return (
    <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-3 space-y-3">
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">Primary Actors</p>
          {[
            { name: 'Customer', desc: 'Initiates search & booking' },
            { name: 'Theater Admin', desc: 'Configures shows & tiers' },
          ].map((actor) => (
            <div
              key={actor.name}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 flex items-center gap-2.5"
            >
              <Users className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <div>
                <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {actor.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{actor.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-6 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 p-4 space-y-3">
          <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100 text-center">
            Ticket Booking System Boundary
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              'Browse Available Seats',
              'Hold & Reserve Seats',
              'Cancel & Refund Booking',
              'Manage Shows & Pricing',
            ].map((uc) => (
              <div
                key={uc}
                className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-center text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                {uc}
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-3 space-y-3">
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">Secondary Actors</p>
          {[
            { name: 'Payment Gateway', desc: 'Authorizes card charges' },
            { name: 'Notification Service', desc: 'Dispatches e-ticket' },
          ].map((actor) => (
            <div
              key={actor.name}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 flex items-center gap-2.5"
            >
              <ShieldCheck className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0" />
              <div>
                <p className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {actor.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{actor.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 4: Identifying Core Entities & Boundaries (Interactive Context Switch) */
/* -------------------------------------------------------------------------- */
const BOUNDED_CONTEXTS = [
  {
    id: 'order',
    name: 'Order Aggregate',
    root: 'Order (Aggregate Root)',
    entities: ['LineItem (Child Entity)'],
    values: ['Money (Value Object)', 'OrderStatus (Enum)'],
    invariant: 'Items can only be added while status == DRAFT; total is computed exclusively from LineItems.',
  },
  {
    id: 'inventory',
    name: 'Inventory Context',
    root: 'WarehouseStock (Aggregate Root)',
    entities: ['StockReservation (Entity)'],
    values: ['SkuCode (Value Object)', 'Quantity (Positive Int)'],
    invariant: 'Available quantity can never drop below zero under concurrent checkout threads.',
  },
  {
    id: 'billing',
    name: 'Billing Context',
    root: 'Invoice (Aggregate Root)',
    entities: ['PaymentAttempt (Entity)'],
    values: ['IdempotencyKey (Value Object)', 'TaxRate (Value Object)'],
    invariant: 'An invoice references Order by orderId only—never mutates Order internals directly.',
  },
];

function DomainModelingDiagram() {
  const [activeId, setActiveId] = useState('order');
  const active = BOUNDED_CONTEXTS.find((c) => c.id === activeId) ?? BOUNDED_CONTEXTS[0];

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg gap-1">
        {BOUNDED_CONTEXTS.map((ctx) => (
          <button
            key={ctx.id}
            type="button"
            onClick={() => setActiveId(ctx.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              ctx.id === activeId
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {ctx.name}
          </button>
        ))}
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
        <div className="rounded-xl border-2 border-blue-500/70 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {active.root}
              </p>
            </div>
            <span className="font-mono text-[11px] text-blue-700 dark:text-blue-400">
              Single Transactional Boundary
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3">
              <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                Internal Entities (Identity)
              </p>
              {active.entities.map((e) => (
                <p key={e} className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  {e}
                </p>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3">
              <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                Immutable Value Objects
              </p>
              {active.values.map((v) => (
                <p key={v} className="font-display text-xs font-semibold text-slate-900 dark:text-slate-100 mt-1">
                  {v}
                </p>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              Enforced Invariant:{' '}
            </span>
            {active.invariant}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LLD 5: Four Pillars of OOP (Interactive Pillar Explorer)                   */
/* -------------------------------------------------------------------------- */
const OOP_PILLARS = [
  {
    id: 'encapsulation',
    label: 'Encapsulation',
    icon: Lock,
    headline: 'Hide mutable state behind validated methods',
    diagramLeft: 'private final String providerName;',
    diagramRight: 'public final void send(recipient, msg) { validate(); deliver(); }',
    takeaway: 'Callers cannot corrupt internal fields or bypass recipient validation.',
  },
  {
    id: 'abstraction',
    label: 'Abstraction',
    icon: Layers,
    headline: 'Expose what a module does, not how it works',
    diagramLeft: 'interface NotificationChannel',
    diagramRight: 'void send(String recipient, String message);',
    takeaway: 'Business services depend on NotificationChannel without knowing SMTP or Twilio SDKs.',
  },
  {
    id: 'inheritance',
    label: 'Inheritance',
    icon: GitBranch,
    headline: 'Share common template behavior across subtypes',
    diagramLeft: 'abstract class BaseChannel',
    diagramRight: 'EmailChannel extends BaseChannel · SmsChannel extends BaseChannel',
    takeaway: 'Shared guard clauses live once in BaseChannel while subclasses implement deliver().',
  },
  {
    id: 'polymorphism',
    label: 'Polymorphism',
    icon: Cpu,
    headline: 'Invoke concrete implementations dynamically at runtime',
    diagramLeft: 'List<NotificationChannel> channels',
    diagramRight: 'channel.send(user, text) -> dispatches to Email or SMS automatically',
    takeaway: 'Add PushChannel later with zero changes to broadcast() — Open/Closed Principle in action.',
  },
];

function OopPillarsDiagram() {
  const [activeId, setActiveId] = useState('encapsulation');
  const pillar = OOP_PILLARS.find((p) => p.id === activeId) ?? OOP_PILLARS[0];
  const Icon = pillar.icon;

  return (
    <div className="space-y-4">
      <div className="inline-flex flex-wrap items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg gap-1">
        {OOP_PILLARS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              item.id === activeId
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="blueprint-grid rounded-xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <motion.div
          key={pillar.id}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 dark:bg-blue-600 text-white">
              <Icon className="w-4 h-4" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                {pillar.label}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{pillar.headline}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
            <div className="md:col-span-5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-3.5 font-mono text-xs text-slate-800 dark:text-slate-200">
              {pillar.diagramLeft}
            </div>
            <div className="hidden md:flex md:col-span-1 justify-center text-blue-600 dark:text-blue-400">
              <ArrowRight className="w-4 h-4" />
            </div>
            <div className="md:col-span-5 rounded-xl border border-blue-300 dark:border-blue-700 bg-blue-50/70 dark:bg-blue-950/60 p-3.5 font-mono text-xs text-blue-900 dark:text-blue-200">
              {pillar.diagramRight}
            </div>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/80 dark:border-slate-800">
            {pillar.takeaway}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
