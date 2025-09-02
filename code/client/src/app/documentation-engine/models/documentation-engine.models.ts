/**
 * TypeScript interfaces for Documentation Engine
 */

export interface DocumentSource {
  id: string;
  url: string;
  type: DocumentSourceType;
  title?: string;
  credentials?: { [key: string]: string };
  configuration?: { [key: string]: any };
  enabled: boolean;
  businessUnit?: string;
}

export enum DocumentSourceType {
  CONFLUENCE = 'CONFLUENCE',
  NOTION = 'NOTION',
  MARKDOWN = 'MARKDOWN',
  API_SPEC = 'API_SPEC'
}

export interface ParsedDocument {
  documentId: string;
  sourceUrl: string;
  sourceType: string;
  title: string;
  content: string;
  metadata: { [key: string]: any };
  sections: DocumentSection[];
  tags: string[];
  qualityMetrics?: DocumentQualityMetrics;
  success: boolean;
  errorMessage?: string;
  parsedAt: Date;
  version?: string;
  links: DocumentLink[];
  codeSnippets: CodeSnippet[];
}

export interface DocumentSection {
  id: string;
  title: string;
  content: string;
  level: number;
  order: number;
}

export interface DocumentLink {
  url: string;
  title: string;
  type: LinkType;
}

export enum LinkType {
  INTERNAL = 'INTERNAL',
  EXTERNAL = 'EXTERNAL',
  CODE_REFERENCE = 'CODE_REFERENCE',
  API_REFERENCE = 'API_REFERENCE'
}

export interface CodeSnippet {
  language: string;
  code: string;
  title?: string;
  validated: boolean;
}

export interface ParsedDocumentCollection {
  documents: ParsedDocument[];
  totalCount: number;
  successCount: number;
  errorCount: number;
  errorMessage?: string;
}

export interface DocumentQualityMetrics {
  overallScore: number;
  completeness: CompletenessMetrics;
  accuracy: AccuracyMetrics;
  clarity: ClarityMetrics;
  maintenance: MaintenanceMetrics;
  issues: QualityIssue[];
  categoryScores: { [key: string]: number };
  assessedAt: Date;
}

export interface CompletenessMetrics {
  score: number;
  hasTitle: boolean;
  hasIntroduction: boolean;
  hasConclusion: boolean;
  hasCodeExamples: boolean;
  hasMetadata: boolean;
  sectionCount: number;
  minimumSections: number;
}

export interface AccuracyMetrics {
  score: number;
  brokenLinksCount: number;
  validatedCodeSnippets: number;
  totalCodeSnippets: number;
  hasRecentUpdates: boolean;
  outofDateReferences: number;
}

export interface ClarityMetrics {
  score: number;
  readabilityScore: number;
  hasGoodStructure: boolean;
  hasConsistentFormatting: boolean;
  averageWordsPerSentence: number;
  targetWordsPerSentence: number;
}

export interface MaintenanceMetrics {
  score: number;
  lastUpdated?: Date;
  daysSinceLastUpdate: number;
  maxDaysWithoutUpdate: number;
  hasVersionControl: boolean;
  hasChangeLog: boolean;
}

export interface QualityIssue {
  category: string;
  description: string;
  severity: QualitySeverity;
  suggestion?: string;
}

export enum QualitySeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface DocumentSearchRequest {
  query?: string;
  filters?: { [key: string]: string };
  offset: number;
  limit: number;
  sortBy: string;
  sortOrder: string;
  includeSnippets: boolean;
  includeFacets: boolean;
  useAdvanced: boolean;
}

export interface DocumentSearchResponse {
  results: DocumentSearchResult[];
  totalCount: number;
  offset: number;
  limit: number;
  query?: string;
  searchTime: number;
  facets?: { [key: string]: { [key: string]: number } };
  errorMessage?: string;
  suggestions: string[];
}

export interface DocumentSearchResult {
  documentId: string;
  title: string;
  content: string; // snippet
  sourceUrl: string;
  sourceType: string;
  tags: string[];
  relevanceScore: number;
  qualityScore: number;
  lastModified?: Date;
  highlights?: { [key: string]: string };
}

export interface DocumentStats {
  totalDocuments: number;
  documentsByType: { [key: string]: number };
  averageQualityScore: number;
  qualityDistribution: { [key: string]: number };
  recentlyUpdated: DocumentSearchResult[];
  errorMessage?: string;
}

export interface DocumentSyncResponse {
  message: string;
  updatedCount: number;
  errorCount: number;
  errorMessage?: string;
}

export interface DocumentQualityStats {
  averageScore: number;
  scoreDistribution: { [key: string]: number };
  totalDocuments: number;
  highQualityCount: number;
  mediumQualityCount: number;
  lowQualityCount: number;
}