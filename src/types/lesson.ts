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

export type LessonDiagramId =
  | 'hld-monolith-microservices'
  | 'hld-distributed-systems-arch'
  | 'hld-client-server'
  | 'hld-soa'
  | 'hld-event-driven'
  | 'lld-vs-hld'
  | 'lld-framework'
  | 'lld-requirements-actors'
  | 'lld-domain-modeling'
  | 'lld-oop-pillars';

export interface LessonContent {
  subtopicId: string;
  readTime: string;
  diagramMode: 'interactive' | 'visual';
  diagramId: LessonDiagramId;
  diagramTitle: string;
  diagramCaption: string;
  summary: string;
  concepts: ConceptPoint[];
  comparison?: {
    title: string;
    leftHeader: string;
    rightHeader: string;
    rows: ComparisonRow[];
  };
  whenToUse: string[];
  tradeoffs: string[];
  javaSection?: {
    title: string;
    description: string;
    files: JavaCodeFile[];
  };
}
