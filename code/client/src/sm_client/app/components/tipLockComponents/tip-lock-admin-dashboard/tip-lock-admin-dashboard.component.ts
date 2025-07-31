import { Component, OnInit, OnDestroy, ViewChild, ChangeDetectorRef } from '@angular/core';
import { Subscription, Observable, interval } from 'rxjs';
import { RecordLockWebSocketService, LockStatusUpdate } from '../../../services/record-lock-websocket.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { UserData } from '../../../common/user/user';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { dateToFrmtDateDetailed } from '../../../utils/dateUtils';
import { isNullOrEmpty } from '../../../utils/objectUtils';

export interface LockSummaryData {
  totalActiveLocks: number;
  locksByModule: Record<string, number>;
  locksByUser: Record<string, number>;
  oldestLock: Date | null;
  averageLockDuration: number;
  recentConflicts: number;
}

export interface AdminLockInfo extends LockStatusUpdate {
  lockDuration: number;
  canRelease: boolean;
  userName?: string;
  userEmail?: string;
  sessionInfo?: string;
}

@Component({
  selector: 'tip-lock-admin-dashboard',
  templateUrl: './tip-lock-admin-dashboard.component.html',
  styleUrls: ['./tip-lock-admin-dashboard.component.scss']
})
export class TipLockAdminDashboardComponent implements OnInit, OnDestroy {
  @ViewChild('locksGrid') locksGrid: GridComponent;

  userData: UserData | null = null;
  isAdminUser = false;
  isLoading = true;
  lastRefresh: Date = new Date();
  
  // Dashboard data
  lockSummary: LockSummaryData = {
    totalActiveLocks: 0,
    locksByModule: {},
    locksByUser: {},
    oldestLock: null,
    averageLockDuration: 0,
    recentConflicts: 0
  };

  activeLocks: AdminLockInfo[] = [];
  selectedLocks: AdminLockInfo[] = [];
  
  // Grid configuration
  locksGridConfig: TipGridConfig<AdminLockInfo> = {
    columns: [],
    showSearchBox: true,
    showRefreshButton: true,
    showExportButton: true,
    allowSorting: true,
    allowFiltering: true,
    allowGrouping: true,
    allowSelection: true,
    selectionMode: 'multiple',
    pageSize: 25
  };

  // Filters
  filterModule = '';
  filterUser = '';
  filterBusinessUnit = '';
  showOnlyOldLocks = false;
  oldLockThresholdHours = 24;

  // Auto-refresh
  autoRefreshEnabled = true;
  autoRefreshInterval = 30; // seconds
  private autoRefreshSubscription: Subscription | null = null;

  private lockStatusSubscription: Subscription | null = null;
  private connectionStatusSubscription: Subscription | null = null;

  constructor(
    private lockWebSocketService: RecordLockWebSocketService,
    private angularDataService: AngularDataService,
    private changeDetectorRef: ChangeDetectorRef
  ) {
    this.setupGridColumns();
  }

  ngOnInit(): void {
    this.initializeComponent();
  }

  ngOnDestroy(): void {
    this.stopAutoRefresh();
    
    if (this.lockStatusSubscription) {
      this.lockStatusSubscription.unsubscribe();
    }
    if (this.connectionStatusSubscription) {
      this.connectionStatusSubscription.unsubscribe();
    }
  }

  private async initializeComponent(): Promise<void> {
    try {
      // Check if user has admin privileges
      await this.checkAdminPrivileges();
      
      if (!this.isAdminUser) {
        this.isLoading = false;
        return;
      }

      // Subscribe to lock status updates
      this.lockStatusSubscription = this.lockWebSocketService.lockStatus$.subscribe(lockMap => {
        this.updateDashboardData(lockMap);
      });

      // Subscribe to connection status
      this.connectionStatusSubscription = this.lockWebSocketService.connectionStatus$.subscribe(isConnected => {
        if (isConnected) {
          this.refreshData();
        }
      });

      // Initial data load
      await this.refreshData();
      
      // Start auto-refresh if enabled
      if (this.autoRefreshEnabled) {
        this.startAutoRefresh();
      }

      this.isLoading = false;
    } catch (error) {
      console.error('Failed to initialize lock admin dashboard:', error);
      this.isLoading = false;
    }
  }

  private async checkAdminPrivileges(): Promise<void> {
    // This would normally check against user permissions
    // For now, assume any user can access (implement proper auth later)
    this.isAdminUser = true;
  }

  private setupGridColumns(): void {
    this.locksGridConfig.columns = [
      {
        dataField: 'moduleCode',
        caption: 'Module',
        width: 100,
        sortOrder: 'asc'
      },
      {
        dataField: 'recordId',
        caption: 'Record ID',
        width: 120
      },
      {
        dataField: 'businessUnit',
        caption: 'Business Unit',
        width: 120
      },
      {
        dataField: 'lockedByName',
        caption: 'Locked By',
        width: 150,
        cellTemplate: 'userNameTemplate'
      },
      {
        dataField: 'lockDate',
        caption: 'Lock Date',
        dataType: 'datetime',
        format: 'MM/dd/yyyy HH:mm:ss',
        width: 160
      },
      {
        dataField: 'lockDuration',
        caption: 'Duration',
        width: 100,
        cellTemplate: 'durationTemplate'
      },
      {
        dataField: 'sessionId',
        caption: 'Session',
        width: 120,
        cellTemplate: 'sessionTemplate'
      },
      {
        dataField: 'actions',
        caption: 'Actions',
        width: 120,
        cellTemplate: 'actionsTemplate',
        allowSorting: false,
        allowFiltering: false
      }
    ] as TipGridColumn<AdminLockInfo>[];
  }

  private updateDashboardData(lockMap: Map<string, LockStatusUpdate>): void {
    const locks = Array.from(lockMap.values());
    
    // Update active locks with admin info
    this.activeLocks = locks.map(lock => {
      const adminLock: AdminLockInfo = {
        ...lock,
        lockDuration: this.calculateLockDuration(lock.lockDate),
        canRelease: this.canReleaseLock(lock),
        userName: lock.lockedByName || lock.lockedBy,
        sessionInfo: this.formatSessionInfo(lock.sessionId)
      };
      return adminLock;
    });

    // Update summary statistics
    this.updateSummaryData(locks);
    
    this.lastRefresh = new Date();
    this.changeDetectorRef.detectChanges();
  }

  private calculateLockDuration(lockDate?: Date): number {
    if (!lockDate) return 0;
    return Date.now() - lockDate.getTime();
  }

  private canReleaseLock(lock: LockStatusUpdate): boolean {
    // Admin can release any lock, but check for business rules
    return this.isAdminUser;
  }

  private formatSessionInfo(sessionId?: string): string {
    if (!sessionId) return '';
    return sessionId.substring(0, 8) + '...';
  }

  private updateSummaryData(locks: LockStatusUpdate[]): void {
    this.lockSummary.totalActiveLocks = locks.length;
    
    // Count by module
    this.lockSummary.locksByModule = {};
    locks.forEach(lock => {
      const module = lock.moduleCode || 'Unknown';
      this.lockSummary.locksByModule[module] = (this.lockSummary.locksByModule[module] || 0) + 1;
    });

    // Count by user
    this.lockSummary.locksByUser = {};
    locks.forEach(lock => {
      const user = lock.lockedByName || lock.lockedBy || 'Unknown';
      this.lockSummary.locksByUser[user] = (this.lockSummary.locksByUser[user] || 0) + 1;
    });

    // Find oldest lock
    this.lockSummary.oldestLock = null;
    if (locks.length > 0) {
      const oldestLock = locks.reduce((oldest, current) => {
        if (!current.lockDate) return oldest;
        if (!oldest || !oldest.lockDate) return current;
        return current.lockDate < oldest.lockDate ? current : oldest;
      });
      this.lockSummary.oldestLock = oldestLock.lockDate || null;
    }

    // Calculate average lock duration
    const now = Date.now();
    const totalDuration = locks.reduce((sum, lock) => {
      if (!lock.lockDate) return sum;
      return sum + (now - lock.lockDate.getTime());
    }, 0);
    this.lockSummary.averageLockDuration = locks.length > 0 ? totalDuration / locks.length : 0;
  }

  async refreshData(): Promise<void> {
    if (!this.isAdminUser) return;
    
    try {
      // Request fresh lock data from the server
      // This would typically call an API endpoint for admin lock data
      this.lastRefresh = new Date();
    } catch (error) {
      console.error('Failed to refresh lock data:', error);
    }
  }

  startAutoRefresh(): void {
    this.stopAutoRefresh();
    if (this.autoRefreshInterval > 0) {
      this.autoRefreshSubscription = interval(this.autoRefreshInterval * 1000).subscribe(() => {
        this.refreshData();
      });
    }
  }

  stopAutoRefresh(): void {
    if (this.autoRefreshSubscription) {
      this.autoRefreshSubscription.unsubscribe();
      this.autoRefreshSubscription = null;
    }
  }

  onAutoRefreshToggle(): void {
    if (this.autoRefreshEnabled) {
      this.startAutoRefresh();
    } else {
      this.stopAutoRefresh();
    }
  }

  onSelectionChanged(selectedRows: AdminLockInfo[]): void {
    this.selectedLocks = selectedRows;
  }

  async releaseLock(lock: AdminLockInfo): Promise<void> {
    if (!this.canReleaseLock(lock)) return;

    try {
      // Call API to release the lock
      this.lockWebSocketService.releaseLock(lock.recordId, lock.moduleCode!, lock.businessUnit!);
      
      // Refresh data after a short delay
      setTimeout(() => this.refreshData(), 1000);
    } catch (error) {
      console.error('Failed to release lock:', error);
    }
  }

  async releaseSelectedLocks(): Promise<void> {
    if (this.selectedLocks.length === 0) return;

    const confirmation = confirm(`Are you sure you want to release ${this.selectedLocks.length} selected locks?`);
    if (!confirmation) return;

    try {
      const releasePromises = this.selectedLocks.map(lock => 
        this.releaseLock(lock)
      );
      
      await Promise.all(releasePromises);
      this.selectedLocks = [];
    } catch (error) {
      console.error('Failed to release selected locks:', error);
    }
  }

  formatDuration(durationMs: number): string {
    if (durationMs <= 0) return '0m';
    
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  }

  formatLastRefresh(): string {
    return dateToFrmtDateDetailed(this.lastRefresh);
  }

  getFilteredLocks(): AdminLockInfo[] {
    let filtered = [...this.activeLocks];

    if (!isNullOrEmpty(this.filterModule)) {
      filtered = filtered.filter(lock => 
        lock.moduleCode?.toLowerCase().includes(this.filterModule.toLowerCase())
      );
    }

    if (!isNullOrEmpty(this.filterUser)) {
      filtered = filtered.filter(lock => 
        lock.lockedByName?.toLowerCase().includes(this.filterUser.toLowerCase()) ||
        lock.lockedBy?.toLowerCase().includes(this.filterUser.toLowerCase())
      );
    }

    if (!isNullOrEmpty(this.filterBusinessUnit)) {
      filtered = filtered.filter(lock => 
        lock.businessUnit?.toLowerCase().includes(this.filterBusinessUnit.toLowerCase())
      );
    }

    if (this.showOnlyOldLocks) {
      const thresholdMs = this.oldLockThresholdHours * 60 * 60 * 1000;
      filtered = filtered.filter(lock => lock.lockDuration > thresholdMs);
    }

    return filtered;
  }

  exportLockData(): void {
    const data = this.getFilteredLocks().map(lock => ({
      Module: lock.moduleCode,
      'Record ID': lock.recordId,
      'Business Unit': lock.businessUnit,
      'Locked By': lock.lockedByName || lock.lockedBy,
      'Lock Date': lock.lockDate ? dateToFrmtDateDetailed(lock.lockDate) : '',
      'Duration': this.formatDuration(lock.lockDuration),
      'Session ID': lock.sessionId
    }));

    // This would typically use a proper export service
    console.log('Export data:', data);
  }

  getUniqueModules(): string[] {
    return [...new Set(this.activeLocks.map(lock => lock.moduleCode).filter(Boolean))];
  }

  getUniqueUsers(): string[] {
    return [...new Set(this.activeLocks.map(lock => lock.lockedByName || lock.lockedBy).filter(Boolean))];
  }

  getUniqueBusinessUnits(): string[] {
    return [...new Set(this.activeLocks.map(lock => lock.businessUnit).filter(Boolean))];
  }
}