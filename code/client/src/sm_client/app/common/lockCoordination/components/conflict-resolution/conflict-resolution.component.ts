import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { ConflictData, ConflictStrategy, ConflictResolution } from '../../models/lock-state.model';

@Component({
  selector: 'app-conflict-resolution',
  templateUrl: './conflict-resolution.component.html',
  styleUrls: ['./conflict-resolution.component.scss']
})
export class ConflictResolutionComponent implements OnInit {
  @Input() conflictData: ConflictData;
  @Input() recordId: string;
  @Input() recordType: string;
  @Output() resolutionSelected = new EventEmitter<ConflictResolution>();
  @Output() cancelled = new EventEmitter<void>();

  selectedStrategy: ConflictStrategy | null = null;
  isResolving = false;
  showDetails = false;
  mergedData: any = null;

  readonly strategies = [
    {
      value: ConflictStrategy.MERGE,
      label: 'Merge Changes',
      description: 'Automatically combine both sets of changes where possible',
      icon: 'merge'
    },
    {
      value: ConflictStrategy.OVERWRITE,
      label: 'Keep My Changes',
      description: 'Override server changes with your local changes',
      icon: 'override'
    },
    {
      value: ConflictStrategy.DISCARD,
      label: 'Keep Server Changes',
      description: 'Discard your changes and use the server version',
      icon: 'discard'
    },
    {
      value: ConflictStrategy.MANUAL,
      label: 'Manual Resolution',
      description: 'Manually select which changes to keep',
      icon: 'manual'
    }
  ];

  ngOnInit(): void {
    if (this.conflictData && this.canAutoMerge()) {
      this.selectedStrategy = ConflictStrategy.MERGE;
      this.performAutoMerge();
    }
  }

  selectStrategy(strategy: ConflictStrategy): void {
    this.selectedStrategy = strategy;
    
    if (strategy === ConflictStrategy.MERGE) {
      this.performAutoMerge();
    } else if (strategy === ConflictStrategy.MANUAL) {
      this.showDetails = true;
    }
  }

  resolveConflict(): void {
    if (!this.selectedStrategy) {
      return;
    }

    this.isResolving = true;
    
    const resolution: ConflictResolution = {
      strategy: this.selectedStrategy,
      resolvedData: this.getResolvedData(),
      resolvedBy: this.getCurrentUserId(),
      resolvedAt: Date.now()
    };

    // Simulate processing time
    setTimeout(() => {
      this.resolutionSelected.emit(resolution);
      this.isResolving = false;
    }, 1000);
  }

  cancel(): void {
    this.cancelled.emit();
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }

  private canAutoMerge(): boolean {
    if (!this.conflictData || !this.conflictData.conflictingChanges) {
      return false;
    }

    // Check if conflicts are in different fields (can be auto-merged)
    const conflictingFields = this.getConflictingFields();
    return conflictingFields.length === 0;
  }

  private getConflictingFields(): string[] {
    // This would analyze the conflicting changes to identify field-level conflicts
    // For now, return empty array to simulate auto-merge capability
    return [];
  }

  private performAutoMerge(): void {
    if (!this.conflictData) {
      return;
    }

    // Simulate auto-merge logic
    this.mergedData = this.mergeChanges(
      this.conflictData.conflictingChanges
    );
  }

  private mergeChanges(changes: any[]): any {
    // Implement sophisticated merge logic here
    // This is a simplified version
    const merged = {};
    
    changes.forEach(change => {
      if (change.field && change.value !== undefined) {
        // Last change wins for now - could be more sophisticated
        merged[change.field] = change.value;
      }
    });

    return merged;
  }

  private getResolvedData(): any {
    switch (this.selectedStrategy) {
      case ConflictStrategy.MERGE:
        return this.mergedData;
      case ConflictStrategy.OVERWRITE:
        return this.getUserChanges();
      case ConflictStrategy.DISCARD:
        return this.getServerChanges();
      case ConflictStrategy.MANUAL:
        return this.getManuallyResolvedData();
      default:
        return null;
    }
  }

  private getUserChanges(): any {
    // Get user's local changes
    return this.conflictData?.conflictingChanges?.filter(c => c.source === 'client') || [];
  }

  private getServerChanges(): any {
    // Get server changes
    return this.conflictData?.conflictingChanges?.filter(c => c.source === 'server') || [];
  }

  private getManuallyResolvedData(): any {
    // Get manually selected resolution
    // This would come from user selections in the UI
    return this.mergedData;
  }

  private getCurrentUserId(): string {
    return window.localStorage.getItem('loginId') || 'anonymous';
  }

  getConflictSummary(): string {
    if (!this.conflictData) {
      return 'No conflict data available';
    }

    const changeCount = this.conflictData.conflictingChanges?.length || 0;
    const timeDiff = Date.now() - (this.conflictData.serverVersion || 0);
    const timeAgo = this.formatTimeAgo(timeDiff);

    return `${changeCount} conflicting changes detected. Server was last updated ${timeAgo}.`;
  }

  private formatTimeAgo(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'just now';
  }

  getStrategyIcon(strategy: ConflictStrategy): string {
    const strategyInfo = this.strategies.find(s => s.value === strategy);
    return strategyInfo?.icon || 'help';
  }

  isStrategySelected(strategy: ConflictStrategy): boolean {
    return this.selectedStrategy === strategy;
  }

  canResolve(): boolean {
    return this.selectedStrategy !== null && !this.isResolving;
  }
}