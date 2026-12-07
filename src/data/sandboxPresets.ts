import { DesignTrack } from './curriculum';

export type ComponentCategory = 'edge' | 'compute' | 'cache' | 'data' | 'async' | 'pattern' | 'concurrency';

export interface PaletteComponent {
  id: string;
  name: string;
  shortRole: string;
  category: ComponentCategory;
  spec: string;
  iconKey:
    | 'globe'
    | 'scale'
    | 'shield'
    | 'zap'
    | 'database'
    | 'layers'
    | 'cpu'
    | 'lock'
    | 'git-branch'
    | 'radio'
    | 'box'
    | 'hard-drive';
}

export interface DropSlot {
  id: string;
  label: string;
  hint: string;
  acceptedCategories: ComponentCategory[];
  recommendedId: string;
  // Coordinates inside the 920x420 diagram canvas
  x: number;
  y: number;
}

export interface FixedNode {
  id: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  kind: 'entry' | 'core' | 'sink';
}

export interface DiagramEdge {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
  label?: string;
  dashed?: boolean;
}

export interface SandboxPreset {
  trackTitle: string;
  heroTitle: string;
  heroSubtitle: string;
  diagramTitle: string;
  diagramSubtitle: string;
  fixedNodes: FixedNode[];
  dropSlots: DropSlot[];
  edges: DiagramEdge[];
  palette: PaletteComponent[];
}

export const SANDBOX_PRESETS: Record<DesignTrack, SandboxPreset> = {
  hld: {
    trackTitle: 'High-Level System Design',
    heroTitle: 'Learn Distributed Architecture by Building It',
    heroSubtitle:
      'Explore macro-level scaling, fault tolerance, and data flow. Use the sidebar to browse consolidated HLD topics, or experiment with the interactive placeholder diagram below.',
    diagramTitle: 'Interactive Architecture Blueprint',
    diagramSubtitle: 'Drag components from the tray into the open architectural zones to assemble a request pipeline.',
    fixedNodes: [
      {
        id: 'client',
        title: 'Web & Mobile Clients',
        subtitle: 'HTTPS / JSON Traffic',
        x: 36,
        y: 170,
        kind: 'entry',
      },
      {
        id: 'app-cluster',
        title: 'Stateless App Cluster',
        subtitle: 'Auto-Scaled Compute',
        x: 472,
        y: 170,
        kind: 'core',
      },
    ],
    dropSlots: [
      {
        id: 'slot-edge',
        label: 'Traffic & Edge Zone',
        hint: 'Drop Load Balancer, CDN, or API Gateway',
        acceptedCategories: ['edge'],
        recommendedId: 'hld-lb',
        x: 244,
        y: 170,
      },
      {
        id: 'slot-cache',
        label: 'Low-Latency Read Zone',
        hint: 'Drop Distributed Cache',
        acceptedCategories: ['cache'],
        recommendedId: 'hld-redis',
        x: 700,
        y: 52,
      },
      {
        id: 'slot-primary-db',
        label: 'Primary Persistence Zone',
        hint: 'Drop Sharded SQL or Object Store',
        acceptedCategories: ['data'],
        recommendedId: 'hld-sharded-db',
        x: 700,
        y: 170,
      },
      {
        id: 'slot-async',
        label: 'Async Decoupling Zone',
        hint: 'Drop Message Queue or Event Stream',
        acceptedCategories: ['async'],
        recommendedId: 'hld-kafka',
        x: 700,
        y: 288,
      },
    ],
    edges: [
      { id: 'e-client-edge', from: { x: 204, y: 210 }, to: { x: 244, y: 210 }, label: 'TLS' },
      { id: 'e-edge-app', from: { x: 428, y: 210 }, to: { x: 472, y: 210 }, label: 'Route' },
      { id: 'e-app-cache', from: { x: 640, y: 194 }, to: { x: 700, y: 92 }, label: 'Read' },
      { id: 'e-app-db', from: { x: 640, y: 210 }, to: { x: 700, y: 210 }, label: 'Write' },
      { id: 'e-app-async', from: { x: 640, y: 226 }, to: { x: 700, y: 328 }, label: 'Publish', dashed: true },
    ],
    palette: [
      {
        id: 'hld-lb',
        name: 'L7 Load Balancer',
        shortRole: 'Traffic distribution & health checks',
        category: 'edge',
        spec: 'Round-Robin / Least-Conn',
        iconKey: 'scale',
      },
      {
        id: 'hld-gateway',
        name: 'API Gateway',
        shortRole: 'Auth, routing & rate limiting',
        category: 'edge',
        spec: 'Token Bucket · TLS',
        iconKey: 'shield',
      },
      {
        id: 'hld-cdn',
        name: 'Edge CDN',
        shortRole: 'Global static & edge caching',
        category: 'edge',
        spec: 'PoP Pull Cache',
        iconKey: 'globe',
      },
      {
        id: 'hld-redis',
        name: 'Redis Cluster',
        shortRole: 'Sub-millisecond in-memory reads',
        category: 'cache',
        spec: 'LRU · Cache-Aside',
        iconKey: 'zap',
      },
      {
        id: 'hld-sharded-db',
        name: 'Sharded SQL DB',
        shortRole: 'ACID relational persistence',
        category: 'data',
        spec: 'Leader-Follower · B+ Tree',
        iconKey: 'database',
      },
      {
        id: 'hld-object-store',
        name: 'Object Storage',
        shortRole: 'Durable media & blob persistence',
        category: 'data',
        spec: '11 Nines Durability',
        iconKey: 'hard-drive',
      },
      {
        id: 'hld-kafka',
        name: 'Event Stream (Kafka)',
        shortRole: 'Partitioned async event log',
        category: 'async',
        spec: 'Pub/Sub · Consumer Groups',
        iconKey: 'layers',
      },
    ],
  },

  lld: {
    trackTitle: 'Low-Level System Design',
    heroTitle: 'Master Object-Oriented Structure & Patterns',
    heroSubtitle:
      'Design clean class hierarchies, SOLID interfaces, and thread-safe modules. Browse consolidated LLD topics on the left, or compose the placeholder class architecture below.',
    diagramTitle: 'Interactive Class & Pattern Blueprint',
    diagramSubtitle: 'Drag object-oriented patterns and synchronization blocks into the architectural slots.',
    fixedNodes: [
      {
        id: 'lld-caller',
        title: 'Domain Service Caller',
        subtitle: 'Entry Use-Case Invocation',
        x: 36,
        y: 170,
        kind: 'entry',
      },
      {
        id: 'lld-orchestrator',
        title: 'Core Domain Engine',
        subtitle: 'SOLID Orchestration Layer',
        x: 472,
        y: 170,
        kind: 'core',
      },
    ],
    dropSlots: [
      {
        id: 'slot-creation',
        label: 'Creation & Entry Slot',
        hint: 'Drop Factory or Facade Interface',
        acceptedCategories: ['pattern'],
        recommendedId: 'lld-factory',
        x: 244,
        y: 170,
      },
      {
        id: 'slot-behavior',
        label: 'Pluggable Behavior Slot',
        hint: 'Drop Strategy or State Machine',
        acceptedCategories: ['pattern'],
        recommendedId: 'lld-strategy',
        x: 700,
        y: 52,
      },
      {
        id: 'slot-concurrency',
        label: 'Concurrency Guard Slot',
        hint: 'Drop Reentrant Lock or Semaphore',
        acceptedCategories: ['concurrency'],
        recommendedId: 'lld-lock',
        x: 700,
        y: 170,
      },
      {
        id: 'slot-events',
        label: 'Decoupled Notification Slot',
        hint: 'Drop Observer Bus or Repository Adapter',
        acceptedCategories: ['pattern', 'data'],
        recommendedId: 'lld-observer',
        x: 700,
        y: 288,
      },
    ],
    edges: [
      { id: 'e-caller-create', from: { x: 204, y: 210 }, to: { x: 244, y: 210 }, label: 'Invoke' },
      { id: 'e-create-core', from: { x: 428, y: 210 }, to: { x: 472, y: 210 }, label: 'Inject' },
      { id: 'e-core-behavior', from: { x: 640, y: 194 }, to: { x: 700, y: 92 }, label: 'Delegate' },
      { id: 'e-core-lock', from: { x: 640, y: 210 }, to: { x: 700, y: 210 }, label: 'Acquire' },
      { id: 'e-core-observer', from: { x: 640, y: 226 }, to: { x: 700, y: 328 }, label: 'Notify', dashed: true },
    ],
    palette: [
      {
        id: 'lld-factory',
        name: 'Factory Method',
        shortRole: 'Encapsulates concrete instantiation',
        category: 'pattern',
        spec: 'Creational · OCP',
        iconKey: 'box',
      },
      {
        id: 'lld-strategy',
        name: 'Strategy Interface',
        shortRole: 'Swappable runtime algorithms',
        category: 'pattern',
        spec: 'Behavioral · DIP',
        iconKey: 'git-branch',
      },
      {
        id: 'lld-state',
        name: 'State Machine',
        shortRole: 'Explicit lifecycle transitions',
        category: 'pattern',
        spec: 'Behavioral · SRP',
        iconKey: 'cpu',
      },
      {
        id: 'lld-observer',
        name: 'Observer Event Bus',
        shortRole: 'Decoupled subscriber updates',
        category: 'pattern',
        spec: 'Behavioral · Pub/Sub',
        iconKey: 'radio',
      },
      {
        id: 'lld-lock',
        name: 'Reentrant RW Lock',
        shortRole: 'Thread-safe shared state guard',
        category: 'concurrency',
        spec: 'Mutual Exclusion',
        iconKey: 'lock',
      },
      {
        id: 'lld-adapter',
        name: 'Repository Adapter',
        shortRole: 'Isolates domain from storage',
        category: 'data',
        spec: 'Structural · Port/Adapter',
        iconKey: 'database',
      },
    ],
  },
};
