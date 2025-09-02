// LINT_TAG Source Control Integration Specialist - Repository Dashboard Component
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { takeUntil, map } from 'rxjs/operators';
import { 
  SourceControlService, 
  Repository, 
  GitProviderType, 
  HealthSummary, 
  OperationStatus,
  RepositoryGroup,
  SecuritySummary
} from './source-control.service';

/**
 * Repository Dashboard Component
 * 
 * Provides comprehensive dashboard for repository management:
 * - Repository listing and filtering
 * - Health status overview
 * - Security status monitoring
 * - Operation progress tracking
 * - Multi-repository operations
 * - Real-time updates
 * - Performance metrics
 */
@Component({
  selector: 'app-repository-dashboard',
  template: `
    <div class="repository-dashboard">
      <!-- Header Section -->
      <div class="dashboard-header">
        <h2>Repository Dashboard</h2>
        <div class="action-buttons">
          <button class="btn btn-primary" (click)="refreshRepositories()">
            <i class="fa fa-refresh" [class.fa-spin]="isLoading"></i>
            Refresh
          </button>
          <button class="btn btn-success" (click)="showConnectProvider()">
            <i class="fa fa-plug"></i>
            Connect Provider
          </button>
          <button class="btn btn-info" (click)="showCreateGroup()">
            <i class="fa fa-folder"></i>
            Create Group
          </button>
        </div>
      </div>

      <!-- Stats Overview -->
      <div class="stats-overview" *ngIf="healthSummary">
        <div class="stat-card healthy">
          <div class="stat-number">{{ healthSummary.healthyCount }}</div>
          <div class="stat-label">Healthy</div>
        </div>
        <div class="stat-card warning">
          <div class="stat-number">{{ healthSummary.warningCount }}</div>
          <div class="stat-label">Warning</div>
        </div>
        <div class="stat-card critical">
          <div class="stat-number">{{ healthSummary.criticalCount }}</div>
          <div class="stat-label">Critical</div>
        </div>
        <div class="stat-card total">
          <div class="stat-number">{{ healthSummary.totalRepositories }}</div>
          <div class="stat-label">Total Repositories</div>
        </div>
        <div class="stat-card score">
          <div class="stat-number">{{ healthSummary.averageHealthScore | number:'1.1-1' }}</div>
          <div class="stat-label">Avg Health Score</div>
        </div>
      </div>

      <!-- Operation Status -->
      <div class="operations-panel" *ngIf="activeOperations && activeOperations.length > 0">
        <h3>Active Operations</h3>
        <div class="operation-item" *ngFor="let operation of activeOperations">
          <div class="operation-info">
            <span class="operation-id">{{ operation.operationId }}</span>
            <span class="operation-type">{{ operation.operationType }}</span>
          </div>
          <div class="operation-status">
            <span class="status-badge" [class]="'status-' + operation.status.toLowerCase()">
              {{ operation.status }}
            </span>
            <div class="progress-bar" *ngIf="operation.progress !== undefined">
              <div class="progress-fill" [style.width.%]="operation.progress"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Repository Groups -->
      <div class="groups-section" *ngIf="repositoryGroups && repositoryGroups.length > 0">
        <h3>Repository Groups</h3>
        <div class="group-grid">
          <div class="group-card" *ngFor="let group of repositoryGroups" (click)="selectGroup(group)">
            <div class="group-header">
              <h4>{{ group.name }}</h4>
              <span class="group-type">{{ group.type }}</span>
            </div>
            <div class="group-info">
              <p>{{ group.description }}</p>
              <span class="repo-count">{{ group.repositoryIds.length }} repositories</span>
            </div>
            <div class="group-actions">
              <button class="btn btn-sm" (click)="performBulkScan(group.name); $event.stopPropagation()">
                <i class="fa fa-search"></i> Scan All
              </button>
              <button class="btn btn-sm" (click)="setupGroupWebhooks(group.name); $event.stopPropagation()">
                <i class="fa fa-link"></i> Webhooks
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Repository List -->
      <div class="repositories-section">
        <div class="section-header">
          <h3>Repositories</h3>
          <div class="filter-controls">
            <input 
              type="text" 
              class="search-input" 
              placeholder="Search repositories..." 
              [(ngModel)]="searchQuery"
              (input)="filterRepositories()">
            <select class="provider-filter" [(ngModel)]="selectedProvider" (change)="filterRepositories()">
              <option value="">All Providers</option>
              <option value="GITHUB">GitHub</option>
              <option value="GITLAB">GitLab</option>
              <option value="BITBUCKET">BitBucket</option>
            </select>
            <select class="status-filter" [(ngModel)]="selectedStatus" (change)="filterRepositories()">
              <option value="">All Status</option>
              <option value="HEALTHY">Healthy</option>
              <option value="WARNING">Warning</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
        </div>

        <div class="repository-grid">
          <div class="repository-card" 
               *ngFor="let repo of filteredRepositories" 
               (click)="selectRepository(repo)">
            <div class="repo-header">
              <div class="repo-title">
                <h4>{{ repo.name }}</h4>
                <span class="repo-owner">{{ repo.fullName.split('/')[0] }}</span>
              </div>
              <div class="repo-status">
                <span class="provider-badge" [class]="'provider-' + repo.provider.toLowerCase()">
                  {{ repo.provider }}
                </span>
                <span class="visibility-badge" [class]="repo.isPrivate ? 'private' : 'public'">
                  {{ repo.isPrivate ? 'Private' : 'Public' }}
                </span>
              </div>
            </div>
            
            <div class="repo-info">
              <p class="repo-description">{{ repo.description || 'No description' }}</p>
              <div class="repo-stats">
                <span class="stat"><i class="fa fa-star"></i> {{ repo.starCount }}</span>
                <span class="stat"><i class="fa fa-code-fork"></i> {{ repo.forkCount }}</span>
                <span class="stat"><i class="fa fa-code"></i> {{ repo.language || 'Unknown' }}</span>
                <span class="stat"><i class="fa fa-clock-o"></i> {{ formatDate(repo.updatedAt) }}</span>
              </div>
            </div>
            
            <div class="repo-actions">
              <button class="btn btn-sm" (click)="scanRepository(repo); $event.stopPropagation()">
                <i class="fa fa-search"></i> Scan
              </button>
              <button class="btn btn-sm" (click)="viewHealth(repo); $event.stopPropagation()">
                <i class="fa fa-heart"></i> Health
              </button>
              <button class="btn btn-sm" (click)="checkSecurity(repo); $event.stopPropagation()">
                <i class="fa fa-shield"></i> Security
              </button>
              <button class="btn btn-sm" (click)="viewRepository(repo); $event.stopPropagation()">
                <i class="fa fa-external-link"></i> View
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading Indicator -->
      <div class="loading-overlay" *ngIf="isLoading">
        <div class="spinner">
          <i class="fa fa-spinner fa-spin"></i>
          <p>Loading repositories...</p>
        </div>
      </div>

      <!-- Error Message -->
      <div class="error-message" *ngIf="errorMessage">
        <i class="fa fa-exclamation-triangle"></i>
        <span>{{ errorMessage }}</span>
        <button class="btn btn-sm" (click)="clearError()">Dismiss</button>
      </div>
    </div>
  `,
  styles: [`
    .repository-dashboard {
      padding: 20px;
      background-color: #f8f9fa;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding-bottom: 15px;
      border-bottom: 2px solid #e9ecef;
    }

    .dashboard-header h2 {
      margin: 0;
      color: #343a40;
    }

    .action-buttons {
      display: flex;
      gap: 10px;
    }

    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }

    .btn-primary { background: #007bff; color: white; }
    .btn-success { background: #28a745; color: white; }
    .btn-info { background: #17a2b8; color: white; }
    .btn-sm { padding: 4px 8px; font-size: 12px; }

    .stats-overview {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      text-align: center;
      border-left: 4px solid #ddd;
    }

    .stat-card.healthy { border-left-color: #28a745; }
    .stat-card.warning { border-left-color: #ffc107; }
    .stat-card.critical { border-left-color: #dc3545; }
    .stat-card.total { border-left-color: #007bff; }
    .stat-card.score { border-left-color: #6f42c1; }

    .stat-number {
      font-size: 2em;
      font-weight: bold;
      color: #343a40;
    }

    .stat-label {
      color: #6c757d;
      margin-top: 5px;
    }

    .operations-panel {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .operation-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      border: 1px solid #e9ecef;
      border-radius: 4px;
      margin-bottom: 10px;
    }

    .status-badge {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 12px;
      text-transform: uppercase;
    }

    .status-running { background: #17a2b8; color: white; }
    .status-completed { background: #28a745; color: white; }
    .status-failed { background: #dc3545; color: white; }

    .progress-bar {
      width: 100px;
      height: 4px;
      background: #e9ecef;
      border-radius: 2px;
      margin-top: 5px;
    }

    .progress-fill {
      height: 100%;
      background: #007bff;
      border-radius: 2px;
      transition: width 0.3s ease;
    }

    .groups-section {
      margin-bottom: 30px;
    }

    .group-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .group-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .group-card:hover {
      transform: translateY(-2px);
    }

    .group-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .group-type {
      background: #e9ecef;
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 12px;
      color: #495057;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .filter-controls {
      display: flex;
      gap: 10px;
    }

    .search-input, .provider-filter, .status-filter {
      padding: 6px 12px;
      border: 1px solid #ced4da;
      border-radius: 4px;
      font-size: 14px;
    }

    .repository-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 20px;
    }

    .repository-card {
      background: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      cursor: pointer;
      transition: transform 0.2s ease;
    }

    .repository-card:hover {
      transform: translateY(-2px);
    }

    .repo-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .repo-title h4 {
      margin: 0 0 5px 0;
      color: #343a40;
    }

    .repo-owner {
      color: #6c757d;
      font-size: 14px;
    }

    .provider-badge, .visibility-badge {
      padding: 2px 8px;
      border-radius: 12px;
      font-size: 11px;
      text-transform: uppercase;
      margin-left: 5px;
    }

    .provider-github { background: #333; color: white; }
    .provider-gitlab { background: #fc6d26; color: white; }
    .provider-bitbucket { background: #0052cc; color: white; }

    .private { background: #dc3545; color: white; }
    .public { background: #28a745; color: white; }

    .repo-description {
      color: #6c757d;
      margin-bottom: 15px;
      font-size: 14px;
    }

    .repo-stats {
      display: flex;
      gap: 15px;
      margin-bottom: 15px;
    }

    .stat {
      font-size: 12px;
      color: #6c757d;
    }

    .repo-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .loading-overlay {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
    }

    .spinner {
      background: white;
      padding: 40px;
      border-radius: 8px;
      text-align: center;
    }

    .error-message {
      position: fixed;
      top: 20px;
      right: 20px;
      background: #dc3545;
      color: white;
      padding: 15px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 1001;
    }
  `]
})
export class RepositoryDashboardComponent implements OnInit, OnDestroy {
  
  repositories: Repository[] = [];
  filteredRepositories: Repository[] = [];
  selectedRepository: Repository | null = null;
  healthSummary: HealthSummary | null = null;
  repositoryGroups: RepositoryGroup[] = [];
  activeOperations: OperationStatus[] = [];
  
  // Filters
  searchQuery = '';
  selectedProvider = '';
  selectedStatus = '';
  
  // UI State
  isLoading = false;
  errorMessage = '';
  
  private destroy$ = new Subject<void>();
  
  constructor(private sourceControlService: SourceControlService) {}
  
  ngOnInit(): void {
    this.initializeDashboard();
    this.subscribeToUpdates();
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  private initializeDashboard(): void {
    this.loadRepositoryGroups();
    this.loadHealthSummary();
    this.refreshRepositories();
  }
  
  private subscribeToUpdates(): void {
    // Subscribe to repositories updates
    this.sourceControlService.repositories$
      .pipe(takeUntil(this.destroy$))
      .subscribe(repositories => {
        this.repositories = repositories;
        this.filterRepositories();
      });
    
    // Subscribe to health updates
    this.sourceControlService.healthStatus$
      .pipe(takeUntil(this.destroy$))
      .subscribe(health => {
        this.healthSummary = health;
      });
    
    // Subscribe to operation status updates
    this.sourceControlService.operationStatus$
      .pipe(takeUntil(this.destroy$))
      .subscribe(operations => {
        this.activeOperations = operations.filter(op => 
          op.status === 'RUNNING' || op.status === 'PENDING'
        );
      });
  }
  
  refreshRepositories(): void {
    this.isLoading = true;
    this.clearError();
    
    // For demo purposes, we'll load from GitHub
    this.sourceControlService.getAllRepositories(GitProviderType.GITHUB, 'demo-user', true)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (repositories) => {
          this.repositories = repositories;
          this.filterRepositories();
          this.isLoading = false;
        },
        error: (error) => {
          this.handleError('Failed to load repositories', error);
          this.isLoading = false;
        }
      });
  }
  
  private loadHealthSummary(): void {
    this.sourceControlService.getHealthSummary()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (summary) => {
          this.healthSummary = summary;
        },
        error: (error) => {
          console.warn('Failed to load health summary:', error);
        }
      });
  }
  
  private loadRepositoryGroups(): void {
    this.sourceControlService.getRepositoryGroups()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (groups) => {
          this.repositoryGroups = groups;
        },
        error: (error) => {
          console.warn('Failed to load repository groups:', error);
        }
      });
  }
  
  filterRepositories(): void {
    let filtered = this.repositories;
    
    // Search filter
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(repo => 
        repo.name.toLowerCase().includes(query) ||
        repo.description?.toLowerCase().includes(query) ||
        repo.fullName.toLowerCase().includes(query)
      );
    }
    
    // Provider filter
    if (this.selectedProvider) {
      filtered = filtered.filter(repo => repo.provider === this.selectedProvider);
    }
    
    // Status filter (would need health status data)
    if (this.selectedStatus) {
      // This would filter by health status if we had that data
    }
    
    this.filteredRepositories = filtered;
  }
  
  selectRepository(repository: Repository): void {
    this.selectedRepository = repository;
    this.sourceControlService.setSelectedRepository(repository);
    // Navigate to repository detail view
  }
  
  selectGroup(group: RepositoryGroup): void {
    // Navigate to group detail view or expand group
  }
  
  scanRepository(repository: Repository): void {
    this.sourceControlService.scanRepository(
      repository.provider as GitProviderType, 
      'demo-user',  // Would get from user context
      repository.fullName.split('/')[0], 
      repository.name
    ).subscribe({
      next: (result) => {
        console.log('Scan completed:', result);
        // Show success message or update UI
      },
      error: (error) => {
        this.handleError('Repository scan failed', error);
      }
    });
  }
  
  viewHealth(repository: Repository): void {
    this.sourceControlService.getRepositoryHealth(
      repository.fullName.split('/')[0], 
      repository.name
    ).subscribe({
      next: (health) => {
        console.log('Health status:', health);
        // Open health detail modal/view
      },
      error: (error) => {
        this.handleError('Failed to get health status', error);
      }
    });
  }
  
  checkSecurity(repository: Repository): void {
    this.sourceControlService.performSecurityCheck(
      repository.provider as GitProviderType,
      'demo-user',
      repository.fullName.split('/')[0],
      repository.name
    ).subscribe({
      next: (result) => {
        console.log('Security check result:', result);
        // Open security detail modal/view
      },
      error: (error) => {
        this.handleError('Security check failed', error);
      }
    });
  }
  
  viewRepository(repository: Repository): void {
    window.open(repository.htmlUrl, '_blank');
  }
  
  performBulkScan(groupName: string): void {
    this.sourceControlService.performBulkScan(groupName)
      .subscribe({
        next: (result) => {
          console.log('Bulk scan started:', result);
          // Operation will be tracked via operation status updates
        },
        error: (error) => {
          this.handleError('Failed to start bulk scan', error);
        }
      });
  }
  
  setupGroupWebhooks(groupName: string): void {
    const webhookUrl = 'https://your-webhook-endpoint.com/webhook';
    const events = ['push', 'pull_request'];
    
    this.sourceControlService.setupGroupWebhooks(groupName, webhookUrl, events)
      .subscribe({
        next: (result) => {
          console.log('Webhook setup started:', result);
        },
        error: (error) => {
          this.handleError('Failed to setup webhooks', error);
        }
      });
  }
  
  showConnectProvider(): void {
    // Open provider connection modal
  }
  
  showCreateGroup(): void {
    // Open group creation modal
  }
  
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return 'Today';
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  }
  
  private handleError(message: string, error: any): void {
    console.error(message, error);
    this.errorMessage = message + ': ' + (error?.message || 'Unknown error');
  }
  
  clearError(): void {
    this.errorMessage = '';
  }
}