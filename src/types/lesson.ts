export interface ConceptPoint {
  heading: string;
  body: string;
}

export interface ComparisonRow {
  dimension: string;
  left: string;
  right: string;
}

export interface JavaCodeFile {
  filename: string;
  caption: string;
  code: string;
}

export interface MentalModel {
  title: string;
  analogy: string;
  takeaway: string;
}

export interface SimpleExplanation {
  example: string;
  points: ConceptPoint[];
  remember: string;
}

export interface DeepDiveItem {
  label: string;
  detail: string;
  metric?: string;
}

export type LessonDiagramId =
  | 'hld-monolith-microservices'
  | 'hld-distributed-systems-arch'
  | 'hld-client-server'
  | 'hld-soa'
  | 'hld-event-driven'
  | 'hld-layered-arch'
  | 'hld-hexagonal-arch'
  | 'hld-ddd'
  | 'hld-api-gateway-pattern'
  | 'hld-bff-pattern'
  | 'hld-functional-non-functional'
  | 'hld-back-of-envelope'
  | 'hld-tail-latency'
  | 'hld-tail-latency-numbers'
  | 'hld-spof-bottlenecks'
  | 'lld-vs-hld'
  | 'lld-framework'
  | 'lld-requirements-actors'
  | 'lld-domain-modeling'
  | 'lld-oop-pillars'
  | 'lld-class-relationships'
  | 'lld-interfaces-abstract'
  | 'lld-uml-class'
  | 'lld-uml-sequence'
  | 'lld-uml-state-machine';

export interface SecondaryDiagram {
  diagramMode: 'interactive' | 'visual';
  diagramId: LessonDiagramId;
  diagramTitle: string;
  diagramCaption: string;
}

export interface LessonContent {
  subtopicId: string;
  readTime: string;
  diagramMode: 'interactive' | 'visual';
  diagramId: LessonDiagramId;
  diagramTitle: string;
  diagramCaption: string;
  secondaryDiagram?: SecondaryDiagram;
  summary: string;
  mentalModel?: MentalModel;
  simpleExplanation?: SimpleExplanation;
  concepts: ConceptPoint[];
  deepDive?: {
    title: string;
    subtitle?: string;
    items: DeepDiveItem[];
  };
  comparison?: {
    title: string;
    leftHeader: string;
    rightHeader: string;
    rows: ComparisonRow[];
  };
  whenToUse: string[];
  tradeoffs: string[];
  interviewChecklist?: string[];
  javaSection?: {
    title: string;
    description: string;
    files: JavaCodeFile[];
  };
}
