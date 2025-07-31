import { Component, Input, OnInit, OnDestroy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { Subscription, Observable } from 'rxjs';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';
import { isNullOrEmpty } from '../../../utils/objectUtils';

export interface LockHistoryEntry {
  id: string;
  recordId: string;
  moduleCode: string;
  businessUnit: string;
  action: 'acquired' | 'released' | 'expired' | 'stolen' | 'conflict';
  userId: string;
  userName: string;
  sessionId: string;
  timestamp: Date;
  duration?: number; // in milliseconds
  details?: string;
  ipAddress?: string;
  userAgent?: string;
  conflictingUserId?: string;
  conflictingUserName?: string;
}

export interface AuditTrailFilter {
  recordId?: string;
  moduleCode?: string;
  businessUnit?: string;
  userId?: string;
  action?: string;
  dateFrom?: Date;
  dateTo?: Date;
  showConflictsOnly?: boolean;
}

@Component({
  selector: 'tip-lock-history-audit',
  templateUrl: './tip-lock-history-audit.component.html',
  styleUrls: ['./tip-lock-history-audit.component.scss']
})
export class TipLockHistoryAuditComponent implements OnInit, OnDestroy {
  @Input() recordId?: string;
  @Input() moduleCode?: string;
  @Input() businessUnit?: string;
  @Input() showFilters = true;
  @Input() maxEntries = 1000;
  @Input() autoRefresh = false;
  @Input() refreshInterval = 30000; // 30 seconds

  @ViewChild('historyGrid') historyGrid: GridComponent;

  isLoading = false;
  historyEntries: LockHistoryEntry[] = [];
  filteredEntries: LockHistoryEntry[] = [];
  
  // Filter state
  filters: AuditTrailFilter = {
    dateFrom: new Date(Date.now() - 24 * 60 * 60 * 1000), // 24 hours ago
    dateTo: new Date()
  };

  // Grid configuration
  historyGridConfig: TipGridConfig<LockHistoryEntry> = {
    columns: [],
    showSearchBox: true,
    showRefreshButton: true,
    showExportButton: true,
    allowSorting: true,
    allowFiltering: true,
    allowGrouping: false,
    allowSelection: false,
    pageSize: 50
  };

  // Summary statistics
  totalEntries = 0;
  conflictCount = 0;
  uniqueUsers = 0;
  averageLockDuration = 0;

  private autoRefreshSubscription: Subscription | null = null;

  constructor(
    private angularDataService: AngularDataService,
    private changeDetectorRef: ChangeDetectorRef
  ) {
    this.setupGridColumns();
  }

  ngOnInit(): void {
    // Set initial filters if provided
    if (this.recordId) this.filters.recordId = this.recordId;
    if (this.moduleCode) this.filters.moduleCode = this.moduleCode;
    if (this.businessUnit) this.filters.businessUnit = this.businessUnit;

    this.loadHistoryData();

    if (this.autoRefresh) {
      this.startAutoRefresh();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoRefresh();
  }

  private setupGridColumns(): void {
    this.historyGridConfig.columns = [
      {
        dataField: 'timestamp',
        caption: 'Timestamp',
        dataType: 'datetime',
        format: 'MM/dd/yyyy HH:mm:ss',
        width: 160,
        sortOrder: 'desc'
      },
      {
        dataField: 'action',
        caption: 'Action',
        width: 100,
        cellTemplate: 'actionTemplate'
      },
      {
        dataField: 'moduleCode',
        caption: 'Module',
        width: 80
      },
      {
        dataField: 'recordId',
        caption: 'Record ID',
        width: 120
      },
      {
        dataField: 'businessUnit',
        caption: 'BU',
        width: 80
      },
      {
        dataField: 'userName',
        caption: 'User',
        width: 150,
        cellTemplate: 'userTemplate'
      },
      {
        dataField: 'duration',
        caption: 'Duration',
        width: 100,
        cellTemplate: 'durationTemplate'
      },
      {
        dataField: 'sessionId',
        caption: 'Session',
        width: 100,
        cellTemplate: 'sessionTemplate'
      },
      {
        dataField: 'details',
        caption: 'Details',
        width: 200,
        cellTemplate: 'detailsTemplate'
      },
      {
        dataField: 'ipAddress',
        caption: 'IP Address',
        width: 120
      }
    ] as TipGridColumn<LockHistoryEntry>[];
  }

  async loadHistoryData(): Promise<void> {
    this.isLoading = true;
    
    try {
      // This would typically call an API endpoint
      // For now, we'll create mock data for demonstration
      this.historyEntries = await this.fetchLockHistory();
      this.applyFilters();
      this.calculateSummaryStats();
      
    } catch (error) {
      console.error('Failed to load lock history:', error);
    } finally {
      this.isLoading = false;
      this.changeDetectorRef.detectChanges();
    }
  }

  private async fetchLockHistory(): Promise<LockHistoryEntry[]> {
    // Mock implementation - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockData: LockHistoryEntry[] = this.generateMockHistoryData();
        resolve(mockData);
      }, 500);
    });
  }

  private generateMockHistoryData(): LockHistoryEntry[] {
    const actions: Array<LockHistoryEntry['action']> = ['acquired', 'released', 'expired', 'stolen', 'conflict'];
    const modules = ['NC', 'CA', 'CH', 'AM', 'RI'];
    const users = ['john.doe', 'jane.smith', 'bob.wilson', 'alice.johnson', 'mike.brown'];
    const userNames = ['John Doe', 'Jane Smith', 'Bob Wilson', 'Alice Johnson', 'Mike Brown'];
    
    const entries: LockHistoryEntry[] = [];
    const now = Date.now();
    
    for (let i = 0; i < 100; i++) {
      const timestamp = new Date(now - Math.random() * 7 * 24 * 60 * 60 * 1000); // Within last 7 days
      const userIndex = Math.floor(Math.random() * users.length);
      const action = actions[Math.floor(Math.random() * actions.length)];
      const moduleCode = modules[Math.floor(Math.random() * modules.length)];
      
      const entry: LockHistoryEntry = {
        id: `hist_${i}`,
        recordId: `${Math.floor(Math.random() * 10000)}`,
        moduleCode,
        businessUnit: 'BU01',
        action,
        userId: users[userIndex],
        userName: userNames[userIndex],
        sessionId: `sess_${Math.random().toString(36).substr(2, 9)}`,
        timestamp,
        ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      };

      if (action === 'released' || action === 'expired') {
        entry.duration = Math.floor(Math.random() * 3600000); // Up to 1 hour
      }

      if (action === 'conflict' || action === 'stolen') {
        const conflictUserIndex = (userIndex + 1) % users.length;
        entry.conflictingUserId = users[conflictUserIndex];
        entry.conflictingUserName = userNames[conflictUserIndex];
        entry.details = `Conflict with ${entry.conflictingUserName}`;
      }

      entries.push(entry);
    }

    return entries.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }

  applyFilters(): void {
    let filtered = [...this.historyEntries];

    if (!isNullOrEmpty(this.filters.recordId)) {
      filtered = filtered.filter(entry => 
        entry.recordId.toLowerCase().includes(this.filters.recordId!.toLowerCase())
      );
    }

    if (!isNullOrEmpty(this.filters.moduleCode)) {
      filtered = filtered.filter(entry => 
        entry.moduleCode === this.filters.moduleCode
      );
    }

    if (!isNullOrEmpty(this.filters.businessUnit)) {
      filtered = filtered.filter(entry => 
        entry.businessUnit === this.filters.businessUnit
      );
    }

    if (!isNullOrEmpty(this.filters.userId)) {
      filtered = filtered.filter(entry => 
        entry.userId.toLowerCase().includes(this.filters.userId!.toLowerCase()) ||
        entry.userName.toLowerCase().includes(this.filters.userId!.toLowerCase())
      );
    }

    if (!isNullOrEmpty(this.filters.action)) {
      filtered = filtered.filter(entry => entry.action === this.filters.action);
    }

    if (this.filters.dateFrom) {
      filtered = filtered.filter(entry => entry.timestamp >= this.filters.dateFrom!);
    }

    if (this.filters.dateTo) {
      filtered = filtered.filter(entry => entry.timestamp <= this.filters.dateTo!);
    }

    if (this.filters.showConflictsOnly) {
      filtered = filtered.filter(entry => 
        entry.action === 'conflict' || entry.action === 'stolen'
      );
    }

    this.filteredEntries = filtered;
  }

  private calculateSummaryStats(): void {
    this.totalEntries = this.filteredEntries.length;
    this.conflictCount = this.filteredEntries.filter(entry => 
      entry.action === 'conflict' || entry.action === 'stolen'
    ).length;
    
    const uniqueUserSet = new Set(this.filteredEntries.map(entry => entry.userId));
    this.uniqueUsers = uniqueUserSet.size;

    const durationsWithValues = this.filteredEntries
      .filter(entry => entry.duration && entry.duration > 0)
      .map(entry => entry.duration!);
    
    this.averageLockDuration = durationsWithValues.length > 0 
      ? durationsWithValues.reduce((sum, duration) => sum + duration, 0) / durationsWithValues.length
      : 0;
  }

  onFilterChange(): void {
    this.applyFilters();
    this.calculateSummaryStats();
  }

  clearFilters(): void {
    this.filters = {
      dateFrom: new Date(Date.now() - 24 * 60 * 60 * 1000),
      dateTo: new Date()
    };
    
    // Preserve original context filters
    if (this.recordId) this.filters.recordId = this.recordId;
    if (this.moduleCode) this.filters.moduleCode = this.moduleCode;
    if (this.businessUnit) this.filters.businessUnit = this.businessUnit;
    
    this.onFilterChange();
  }

  async refreshData(): Promise<void> {
    await this.loadHistoryData();
  }

  exportHistory(): void {
    const exportData = this.filteredEntries.map(entry => ({
      'Timestamp': dateToFrmtDateDetailed(entry.timestamp),
      'Action': entry.action,
      'Module': entry.moduleCode,
      'Record ID': entry.recordId,
      'Business Unit': entry.businessUnit,
      'User': entry.userName,
      'Duration': entry.duration ? this.formatDuration(entry.duration) : '',
      'Session ID': entry.sessionId,
      'Details': entry.details || '',
      'IP Address': entry.ipAddress || ''
    }));

    // This would typically use a proper export service
    console.log('Export lock history:', exportData);
  }

  formatDuration(durationMs: number): string {
    if (durationMs <= 0) return '';
    
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((durationMs % (1000 * 60)) / 1000);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }
    return `${seconds}s`;
  }

  getActionClass(action: string): string {
    switch (action) {
      case 'acquired':
        return 'badge bg-success';
      case 'released':
        return 'badge bg-secondary';
      case 'expired':
        return 'badge bg-warning';
      case 'stolen':
        return 'badge bg-danger';
      case 'conflict':
        return 'badge bg-danger';
      default:
        return 'badge bg-light text-dark';
    }
  }

  getActionIcon(action: string): string {
    switch (action) {
      case 'acquired':
        return 'fa-lock';
      case 'released':
        return 'fa-unlock';
      case 'expired':
        return 'fa-clock-o';
      case 'stolen':
        return 'fa-ban';
      case 'conflict':
        return 'fa-exclamation-triangle';
      default:
        return 'fa-question';
    }
  }

  getUniqueModules(): string[] {
    return [...new Set(this.historyEntries.map(entry => entry.moduleCode))];
  }

  getUniqueBusinessUnits(): string[] {
    return [...new Set(this.historyEntries.map(entry => entry.businessUnit))];
  }

  getUniqueActions(): string[] {
    return [...new Set(this.historyEntries.map(entry => entry.action))];
  }

  private startAutoRefresh(): void {
    this.stopAutoRefresh();
    if (this.refreshInterval > 0) {
      this.autoRefreshSubscription = setInterval(() => {
        this.refreshData();
      }, this.refreshInterval);
    }
  }

  private stopAutoRefresh(): void {
    if (this.autoRefreshSubscription) {
      clearInterval(this.autoRefreshSubscription);
      this.autoRefreshSubscription = null;
    }
  }

  onAutoRefreshToggle(): void {
    if (this.autoRefresh) {
      this.startAutoRefresh();
    } else {
      this.stopAutoRefresh();
    }
  }
}