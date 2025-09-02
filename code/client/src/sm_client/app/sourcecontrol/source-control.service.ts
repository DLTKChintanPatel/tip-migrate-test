// LINT_TAG Source Control Integration Specialist - Angular Service
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, interval, Subject } from 'rxjs';
import { catchError, map, tap, retry, switchMap, takeUntil } from 'rxjs/operators';

/**
 * Source Control Integration Service
 * 
 * Provides Angular frontend integration for Git repository management:
 * - Repository listing and management
 * - Branch and commit tracking
 * - File content retrieval
 * - Webhook management
 * - Health monitoring
 * - Security scanning
 * - Multi-repository operations
 * - Real-time updates
 * - Performance optimization
 * - Error handling
 */
@Injectable({
  providedIn: 'root'
})
export class SourceControlService {
  
  private readonly apiBaseUrl = '/api/sourcecontrol';
  private readonly webhookBaseUrl = '/api/webhooks';
  
  // State management
  private repositoriesSubject = new BehaviorSubject<Repository[]>([]);
  private selectedRepositorySubject = new BehaviorSubject<Repository | null>(null);
  private healthStatusSubject = new BehaviorSubject<HealthSummary | null>(null);
  private operationStatusSubject = new BehaviorSubject<OperationStatus[]>([]);
  
  // Observables
  public repositories$ = this.repositoriesSubject.asObservable();
  public selectedRepository$ = this.selectedRepositorySubject.asObservable();
  public healthStatus$ = this.healthStatusSubject.asObservable();
  public operationStatus$ = this.operationStatusSubject.asObservable();
  
  // Real-time updates
  private destroy$ = new Subject<void>();
  private healthPolling$ = interval(30000); // Poll every 30 seconds
  private operationPolling$ = interval(5000); // Poll operations every 5 seconds
  
  constructor(private http: HttpClient) {
    this.startHealthPolling();
    this.startOperationPolling();
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  // Git Provider Management
  
  connectToProvider(providerType: GitProviderType, customUrl?: string, username?: string): Observable<GitProvider> {
    const payload = {
      providerType,
      customUrl,
      username
    };
    
    return this.http.post<GitProvider>(`${this.apiBaseUrl}/providers/connect`, payload)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getConnectedProviders(): Observable<GitProvider[]> {
    return this.http.get<GitProvider[]>(`${this.apiBaseUrl}/providers`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Repository Operations
  
  getAllRepositories(providerType: GitProviderType, username: string, forceRefresh = false): Observable<Repository[]> {
    let params = new HttpParams()
      .set('providerType', providerType)
      .set('username', username);
    
    if (forceRefresh) {
      params = params.set('forceRefresh', 'true');
    }
    
    return this.http.get<Repository[]>(`${this.apiBaseUrl}/repositories`, { params })
      .pipe(
        tap(repositories => this.repositoriesSubject.next(repositories)),
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getRepository(providerType: GitProviderType, username: string, owner: string, repoName: string): Observable<Repository> {
    const params = new HttpParams()
      .set('providerType', providerType)
      .set('username', username)
      .set('owner', owner)
      .set('repoName', repoName);
    
    return this.http.get<Repository>(`${this.apiBaseUrl}/repositories/detail`, { params })
      .pipe(
        tap(repository => this.selectedRepositorySubject.next(repository)),
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getRepositoryBranches(providerType: GitProviderType, username: string, 
                       owner: string, repoName: string): Observable<Branch[]> {
    const params = new HttpParams()
      .set('providerType', providerType)
      .set('username', username)
      .set('owner', owner)
      .set('repoName', repoName);
    
    return this.http.get<Branch[]>(`${this.apiBaseUrl}/repositories/branches`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getCommitHistory(providerType: GitProviderType, username: string, owner: string, 
                  repoName: string, branch: string, limit = 50): Observable<Commit[]> {
    const params = new HttpParams()
      .set('providerType', providerType)
      .set('username', username)
      .set('owner', owner)
      .set('repoName', repoName)
      .set('branch', branch)
      .set('limit', limit.toString());
    
    return this.http.get<Commit[]>(`${this.apiBaseUrl}/repositories/commits`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getFileContent(providerType: GitProviderType, username: string, owner: string, 
                repoName: string, filePath: string, branch = 'main'): Observable<FileContent> {
    const params = new HttpParams()
      .set('providerType', providerType)
      .set('username', username)
      .set('owner', owner)
      .set('repoName', repoName)
      .set('filePath', filePath)
      .set('branch', branch);
    
    return this.http.get<FileContent>(`${this.apiBaseUrl}/repositories/files/content`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Repository Scanning
  
  scanRepository(providerType: GitProviderType, username: string, 
                owner: string, repoName: string): Observable<RepositoryScanResult> {
    const payload = {
      providerType,
      username,
      owner,
      repoName
    };
    
    return this.http.post<RepositoryScanResult>(`${this.apiBaseUrl}/repositories/scan`, payload)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  
  getRepositoryScanResult(owner: string, repoName: string): Observable<RepositoryScanResult> {
    const params = new HttpParams()
      .set('owner', owner)
      .set('repoName', repoName);
    
    return this.http.get<RepositoryScanResult>(`${this.apiBaseUrl}/repositories/scan/result`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Health Monitoring
  
  getRepositoryHealth(owner: string, repoName: string): Observable<RepositoryHealthStatus> {
    const params = new HttpParams()
      .set('owner', owner)
      .set('repoName', repoName);
    
    return this.http.get<RepositoryHealthStatus>(`${this.apiBaseUrl}/health/repository`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getHealthSummary(): Observable<HealthSummary> {
    return this.http.get<HealthSummary>(`${this.apiBaseUrl}/health/summary`)
      .pipe(
        tap(summary => this.healthStatusSubject.next(summary)),
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getHealthReport(owner: string, repoName: string): Observable<HealthReport> {
    const params = new HttpParams()
      .set('owner', owner)
      .set('repoName', repoName);
    
    return this.http.get<HealthReport>(`${this.apiBaseUrl}/health/report`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Security Operations
  
  performSecurityCheck(providerType: GitProviderType, username: string, 
                      owner: string, repoName: string): Observable<SecurityComplianceResult> {
    const payload = {
      providerType,
      username,
      owner,
      repoName
    };
    
    return this.http.post<SecurityComplianceResult>(`${this.apiBaseUrl}/security/check`, payload)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  
  getSecurityScanResult(repositoryId: string): Observable<SecurityScanResult> {
    const params = new HttpParams().set('repositoryId', repositoryId);
    
    return this.http.get<SecurityScanResult>(`${this.apiBaseUrl}/security/scan/result`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getSecuritySummary(repositoryIds: string[]): Observable<SecuritySummary> {
    const payload = { repositoryIds };
    
    return this.http.post<SecuritySummary>(`${this.apiBaseUrl}/security/summary`, payload)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Webhook Management
  
  setupWebhook(providerType: GitProviderType, username: string, owner: string, 
              repoName: string, webhookUrl: string, events: string[]): Observable<WebhookResponse> {
    const payload = {
      providerType,
      username,
      owner,
      repoName,
      webhookUrl,
      events
    };
    
    return this.http.post<WebhookResponse>(`${this.apiBaseUrl}/webhooks/setup`, payload)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  
  getWebhookRegistrations(): Observable<WebhookRegistration[]> {
    return this.http.get<WebhookRegistration[]>(`${this.webhookBaseUrl}/registrations`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getWebhookStatistics(): Observable<WebhookStatistics> {
    return this.http.get<WebhookStatistics>(`${this.webhookBaseUrl}/statistics`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Multi-Repository Operations
  
  createRepositoryGroup(groupName: string, groupType: GroupType, 
                       description: string, repositoryIds: string[]): Observable<void> {
    const payload = {
      groupName,
      groupType,
      description,
      repositoryIds
    };
    
    return this.http.post<void>(`${this.apiBaseUrl}/groups/create`, payload)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  
  getRepositoryGroups(): Observable<RepositoryGroup[]> {
    return this.http.get<RepositoryGroup[]>(`${this.apiBaseUrl}/groups`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  performBulkScan(groupName: string): Observable<BulkOperationResult> {
    const payload = { groupName };
    
    return this.http.post<BulkOperationResult>(`${this.apiBaseUrl}/operations/bulk-scan`, payload)
      .pipe(
        tap(result => this.addOperationStatus(result)),
        retry(1),
        catchError(this.handleError)
      );
  }
  
  applyEnterprisePolicy(policyId: string, groupName: string): Observable<BulkOperationResult> {
    const payload = { policyId, groupName };
    
    return this.http.post<BulkOperationResult>(`${this.apiBaseUrl}/operations/apply-policy`, payload)
      .pipe(
        tap(result => this.addOperationStatus(result)),
        retry(1),
        catchError(this.handleError)
      );
  }
  
  setupGroupWebhooks(groupName: string, webhookUrl: string, events: string[]): Observable<BulkOperationResult> {
    const payload = { groupName, webhookUrl, events };
    
    return this.http.post<BulkOperationResult>(`${this.apiBaseUrl}/operations/setup-webhooks`, payload)
      .pipe(
        tap(result => this.addOperationStatus(result)),
        retry(1),
        catchError(this.handleError)
      );
  }
  
  getOperationStatus(operationId: string): Observable<OperationStatus> {
    const params = new HttpParams().set('operationId', operationId);
    
    return this.http.get<OperationStatus>(`${this.apiBaseUrl}/operations/status`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Analytics and Reporting
  
  generateEnterpriseReport(): Observable<EnterpriseRepositoryReport> {
    return this.http.get<EnterpriseRepositoryReport>(`${this.apiBaseUrl}/analytics/enterprise-report`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  analyzeDependencies(repositoryId: string): Observable<DependencyAnalysisResult> {
    const params = new HttpParams().set('repositoryId', repositoryId);
    
    return this.http.get<DependencyAnalysisResult>(`${this.apiBaseUrl}/analytics/dependencies`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // Cache Management
  
  getCacheStatistics(): Observable<CacheStatistics> {
    return this.http.get<CacheStatistics>(`${this.apiBaseUrl}/cache/statistics`)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  clearCache(pattern?: string): Observable<void> {
    let params = new HttpParams();
    if (pattern) {
      params = params.set('pattern', pattern);
    }
    
    return this.http.post<void>(`${this.apiBaseUrl}/cache/clear`, null, { params })
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  
  warmUpCache(repositoryKeys: string[]): Observable<void> {
    const payload = { repositoryKeys };
    
    return this.http.post<void>(`${this.apiBaseUrl}/cache/warmup`, payload)
      .pipe(
        retry(1),
        catchError(this.handleError)
      );
  }
  
  // Utility Methods
  
  searchRepositories(query: string, providerType?: GitProviderType): Observable<Repository[]> {
    let params = new HttpParams().set('query', query);
    if (providerType) {
      params = params.set('providerType', providerType);
    }
    
    return this.http.get<Repository[]>(`${this.apiBaseUrl}/repositories/search`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  validateRepositoryAccess(providerType: GitProviderType, username: string, 
                          owner: string, repoName: string): Observable<AccessValidationResult> {
    const payload = { providerType, username, owner, repoName };
    
    return this.http.post<AccessValidationResult>(`${this.apiBaseUrl}/repositories/validate-access`, payload)
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  getRepositoryFileTree(providerType: GitProviderType, username: string, 
                       owner: string, repoName: string, branch = 'main'): Observable<FileTree[]> {
    const params = new HttpParams()
      .set('providerType', providerType)
      .set('username', username)
      .set('owner', owner)
      .set('repoName', repoName)
      .set('branch', branch);
    
    return this.http.get<FileTree[]>(`${this.apiBaseUrl}/repositories/files/tree`, { params })
      .pipe(
        retry(2),
        catchError(this.handleError)
      );
  }
  
  // State Management Helpers
  
  setSelectedRepository(repository: Repository | null): void {
    this.selectedRepositorySubject.next(repository);
  }
  
  addOperationStatus(operation: BulkOperationResult): void {
    const currentOperations = this.operationStatusSubject.value;
    const operationStatus: OperationStatus = {
      operationId: operation.operationId,
      operationType: operation.operationType,
      status: 'RUNNING',
      progress: 0,
      startTime: operation.startTime,
      message: 'Operation started'
    };
    
    this.operationStatusSubject.next([...currentOperations, operationStatus]);
  }
  
  updateOperationStatus(operationId: string, status: OperationStatus): void {
    const currentOperations = this.operationStatusSubject.value;
    const updatedOperations = currentOperations.map(op => 
      op.operationId === operationId ? status : op
    );
    this.operationStatusSubject.next(updatedOperations);
  }
  
  removeCompletedOperations(): void {
    const currentOperations = this.operationStatusSubject.value;
    const activeOperations = currentOperations.filter(op => 
      op.status === 'RUNNING' || op.status === 'PENDING'
    );
    this.operationStatusSubject.next(activeOperations);
  }
  
  // Real-time Updates
  
  private startHealthPolling(): void {
    this.healthPolling$
      .pipe(
        switchMap(() => this.getHealthSummary()),
        takeUntil(this.destroy$),
        catchError(error => {
          console.warn('Health polling error:', error);
          return [];
        })
      )
      .subscribe();
  }
  
  private startOperationPolling(): void {
    this.operationPolling$
      .pipe(
        switchMap(() => {
          const activeOperations = this.operationStatusSubject.value
            .filter(op => op.status === 'RUNNING' || op.status === 'PENDING');
          
          if (activeOperations.length === 0) {
            return [];
          }
          
          return Promise.all(
            activeOperations.map(op => 
              this.getOperationStatus(op.operationId).toPromise()
            )
          );
        }),
        takeUntil(this.destroy$),
        catchError(error => {
          console.warn('Operation polling error:', error);
          return [];
        })
      )
      .subscribe(statuses => {
        if (statuses && statuses.length > 0) {
          statuses.forEach(status => {
            if (status) {
              this.updateOperationStatus(status.operationId, status);
            }
          });
        }
      });
  }
  
  // Error Handling
  
  private handleError = (error: any): Observable<never> => {
    console.error('Source Control Service Error:', error);
    
    let errorMessage = 'An error occurred';
    
    if (error.error?.message) {
      errorMessage = error.error.message;
    } else if (error.message) {
      errorMessage = error.message;
    } else if (typeof error === 'string') {
      errorMessage = error;
    }
    
    // You could emit to a global error service here
    throw new Error(errorMessage);
  };
}

// Type Definitions

export interface Repository {
  id: string;
  name: string;
  fullName: string;
  description: string;
  htmlUrl: string;
  cloneUrl: string;
  sshUrl: string;
  defaultBranch: string;
  isPrivate: boolean;
  language: string;
  size: number;
  starCount: number;
  forkCount: number;
  createdAt: string;
  updatedAt: string;
  provider: GitProviderType;
  providerId: string;
}

export interface Branch {
  name: string;
  commitSha: string;
  commitUrl: string;
  protected: boolean;
}

export interface Commit {
  sha: string;
  message: string;
  author: string;
  authorEmail: string;
  date: string;
  url: string;
}

export interface FileContent {
  path: string;
  name: string;
  content: string;
  encoding: string;
  size: number;
  sha: string;
  url: string;
}

export interface FileTree {
  path: string;
  type: string;
  size: number;
  sha: string;
}

export interface GitProvider {
  type: GitProviderType;
  apiBaseUrl: string;
  username: string;
  connected: boolean;
}

export interface RepositoryScanResult {
  repository: Repository;
  branches: Branch[];
  commits: Commit[];
  fileTree: FileTree[];
  securityScanResult: SecurityScanResult;
  scanTimestamp: string;
}

export interface SecurityScanResult {
  repositoryId: string;
  scanTimestamp: string;
  scannerVersion: string;
  securityScore: number;
  hasVulnerabilities: boolean;
  hasSecretsExposed: boolean;
  hasInsecureDependencies: boolean;
  secretFindings: SecurityFinding[];
  dependencyFindings: SecurityFinding[];
  codeFindings: SecurityFinding[];
  configFindings: SecurityFinding[];
}

export interface SecurityFinding {
  type: string;
  severity: string;
  title: string;
  description: string;
  filePath: string;
  recommendation: string;
}

export interface RepositoryHealthStatus {
  owner: string;
  repoName: string;
  status: string;
  commitFrequency: number;
  branchCount: number;
  lastActivityHours: number;
  healthIssues: string[];
  lastChecked: string;
}

export interface HealthSummary {
  totalRepositories: number;
  healthyCount: number;
  warningCount: number;
  criticalCount: number;
  unknownCount: number;
  averageHealthScore: number;
}

export interface HealthReport {
  repository: Repository;
  overallStatus: string;
  healthScore: number;
  categoryScores: { [key: string]: number };
  issues: string[];
  recommendations: string[];
  reportTimestamp: string;
}

export interface SecurityComplianceResult {
  repositoryId: string;
  complianceStatus: string;
  securityIssues: string[];
  recommendations: string[];
  securityScore: number;
  scanDate: string;
}

export interface SecuritySummary {
  totalRepositories: number;
  scannedRepositories: number;
  repositoriesWithIssues: number;
  averageSecurityScore: number;
  findingsBySeverity: { [key: string]: number };
}

export interface WebhookRegistration {
  provider: string;
  owner: string;
  repoName: string;
  webhookId: string;
  events: string[];
  registeredAt: string;
  isActive: boolean;
}

export interface WebhookResponse {
  success: boolean;
  webhookId: string;
  message: string;
}

export interface WebhookStatistics {
  totalRegistrations: number;
  activeRegistrations: number;
  queueSize: number;
  maxQueueSize: number;
  eventListeners: number;
}

export interface RepositoryGroup {
  name: string;
  type: GroupType;
  description: string;
  repositoryIds: string[];
  createdAt: string;
  isActive: boolean;
}

export interface BulkOperationResult {
  operationId: string;
  operationType: string;
  startTime: string;
  endTime?: string;
  totalRepositories: number;
  successfulRepositories: number;
  failedRepositories: number;
  duration?: number;
}

export interface OperationStatus {
  operationId: string;
  operationType?: string;
  status: string;
  progress?: number;
  startTime?: string;
  endTime?: string;
  message: string;
}

export interface EnterpriseRepositoryReport {
  reportDate: string;
  totalGroups: number;
  activeGroups: number;
  groupsByType: { [key: string]: number };
  totalRepositories: number;
  repositoriesByProvider: { [key: string]: number };
  healthyRepositories: number;
  warningRepositories: number;
  criticalRepositories: number;
  averageHealthScore: number;
  totalDependencies: number;
  repositoriesWithDependencies: number;
  mostConnectedRepositories: { [key: string]: number };
}

export interface DependencyAnalysisResult {
  repositoryId: string;
  directDependencies: string[];
  transitiveDependencies: string[];
  dependentRepositories: string[];
  impactScore: number;
  analysisTime: string;
}

export interface CacheStatistics {
  memoryEntries: number;
  maxMemoryEntries: number;
  diskSizeMB: number;
  maxDiskSizeMB: number;
  repositoriesHitRate: number;
  repositoryHitRate: number;
  branchesHitRate: number;
  commitsHitRate: number;
  filesHitRate: number;
}

export interface AccessValidationResult {
  hasAccess: boolean;
  accessLevel: string;
  message: string;
}

export enum GitProviderType {
  GITHUB = 'GITHUB',
  GITLAB = 'GITLAB',
  BITBUCKET = 'BITBUCKET',
  GITHUB_ENTERPRISE = 'GITHUB_ENTERPRISE',
  GITLAB_SELF_HOSTED = 'GITLAB_SELF_HOSTED'
}

export enum GroupType {
  TEAM = 'TEAM',
  PROJECT = 'PROJECT',
  TECHNOLOGY = 'TECHNOLOGY',
  BUSINESS_UNIT = 'BUSINESS_UNIT',
  SECURITY_LEVEL = 'SECURITY_LEVEL'
}