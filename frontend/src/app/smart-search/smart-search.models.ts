/**
 * TypeScript models for Smart Search functionality
 * Matches the Java DTO classes for consistent API communication
 */

export interface NlsQueryRequest {
  question: string;
  moduleType: string;
  useCache?: boolean;
  userId?: number | null;
}

export interface NlsQueryResponse {
  success: boolean;
  queryParams?: { [key: string]: any };
  question?: string;
  moduleType?: string;
  cached?: boolean;
  processingTimeMs?: number;
  aiModel?: string;
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  cost?: number;
  timestamp?: string;
  error?: string;
  errorCode?: string;
}

export interface NlsHistoryDto {
  historyId: number;
  question: string;
  moduleType: string;
  queryParams?: string;
  logDate: string;
  aiModel?: string;
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  cost?: number;
}

export interface NlsSettingDto {
  settingId?: number;
  name: string;
  value: string;
  moduleType?: string;
  description?: string;
  modifiedAt?: string;
  modifiedBy?: number;
  isGlobal?: boolean;
}

export interface NlsStatisticsDto {
  reportGeneratedAt: string;
  periodStart: string;
  periodEnd: string;
  totalQueries: number;
  uniqueUsers: number;
  totalTokens: number;
  totalCost: number;
  averageTokensPerQuery: number;
  averageCostPerQuery: number;
  moduleStatistics: ModuleStatistic[];
  aiModelStatistics: AiModelStatistic[];
  dailyUsage: DailyUsage[];
}

export interface ModuleStatistic {
  moduleType: string;
  queryCount: number;
  totalTokens: number;
  totalCost: number;
  averageTokensPerQuery: number;
}

export interface AiModelStatistic {
  aiModel: string;
  queryCount: number;
  totalTokens: number;
  totalCost: number;
}

export interface DailyUsage {
  date: string;
  queryCount: number;
  totalCost: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errorCode?: string;
  timestamp: string;
  path?: string;
}

export interface SecurityValidationReport {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

// Enums and constants
export enum ModuleType {
  NC = 'NC',
  IP = 'IP', 
  DM = 'DM',
  CA = 'CA',
  AM = 'AM',
  CM = 'CM',
  RM = 'RM',
  SM = 'SM',
  GT = 'GT',
  TM = 'TM',
  RI = 'RI',
  WI = 'WI',
  SPC = 'SPC',
  SFE = 'SFE',
  TC = 'TC',
  CH = 'CH',
  FAI = 'FAI'
}

export enum NcStatus {
  NEW = 'NEW',
  WCL = 'WCL',
  CLS = 'CLS',
  INP = 'INP',
  APR = 'APR',
  REJ = 'REJ'
}

export enum Priority {
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW'
}

// Configuration interfaces
export interface SmartSearchConfig {
  moduleType: ModuleType;
  maxQueryLength: number;
  enableCache: boolean;
  showHistory: boolean;
  showExamples: boolean;
  placeholder?: string;
  apiTimeout?: number;
  retryAttempts?: number;
}

export interface ModuleFieldConfig {
  fieldName: string;
  displayName: string;
  description: string;
  dataType: 'string' | 'number' | 'boolean' | 'date';
  required: boolean;
  searchable: boolean;
  validValues?: string[];
  validOperators?: string[];
}

// Error types
export class SmartSearchError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number,
    public details?: any
  ) {
    super(message);
    this.name = 'SmartSearchError';
  }
}

export class ValidationError extends SmartSearchError {
  constructor(message: string, public validationErrors: string[]) {
    super(message, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
  }
}

export class SecurityError extends SmartSearchError {
  constructor(message: string, public securityViolations: string[]) {
    super(message, 'SECURITY_ERROR');
    this.name = 'SecurityError';
  }
}

// Utility types
export type QueryOperator = '=' | '!=' | '>' | '>=' | '<' | '<=' | 'LIKE' | 'NOT LIKE' | 'IN' | 'NOT IN' | 'BETWEEN';

export interface QueryParameter {
  field: string;
  operator: QueryOperator;
  value: any;
  dataType?: string;
}

export interface QueryResult {
  success: boolean;
  parameters: QueryParameter[];
  metadata: {
    processingTime: number;
    cached: boolean;
    tokenCount: number;
    cost: number;
    model: string;
  };
  error?: string;
}

// Component state interfaces
export interface SmartSearchState {
  isLoading: boolean;
  currentQuery: string;
  lastResponse: NlsQueryResponse | null;
  history: NlsHistoryDto[];
  examples: string[];
  error: string | null;
  showHistoryPanel: boolean;
  showExamplesPanel: boolean;
}

export interface HistoryFilter {
  moduleType?: string;
  startDate?: Date;
  endDate?: Date;
  userId?: number;
  limit?: number;
}

// Search suggestion interface
export interface SearchSuggestion {
  text: string;
  type: 'history' | 'example' | 'template';
  metadata?: {
    frequency?: number;
    lastUsed?: string;
    moduleType?: string;
  };
}