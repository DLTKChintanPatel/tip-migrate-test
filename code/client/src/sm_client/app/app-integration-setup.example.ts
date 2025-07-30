// EXAMPLE: Complete setup and integration of the Record Lock Management System
// This file shows how to integrate the lock management system into the main TIP application

import { NgModule, APP_INITIALIZER } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouter } from '@uirouter/angular';

// Import the lock management module
import { RecordLockManagementModule } from './modules/record-lock-management.module';
import { RecordLockGuard } from './guards/record-lock.guard';
import { LockPerformanceOptimizerService } from './services/lock-performance-optimizer.service';

// Import existing services and components
import { NotificationService } from './common/notification/notification.service';

/**
 * Factory function to initialize lock management system
 */
export function initializeLockManagement(
  router: UIRouter,
  lockGuard: RecordLockGuard,
  performanceOptimizer: LockPerformanceOptimizerService
) {
  return () => {
    // Setup router hooks for automatic lock management
    lockGuard.setupRouterHooks(router);
    
    // Enable performance optimizations
    if (!window.location.hostname.includes('localhost')) {
      performanceOptimizer.enablePerformanceMode();
    }
    
    console.log('Record Lock Management System initialized');
  };
}

/**
 * Enhanced App Module with Lock Management Integration
 */
@NgModule({
  imports: [
    CommonModule,
    RecordLockManagementModule // Import the lock management module
  ],
  providers: [
    RecordLockGuard,
    LockPerformanceOptimizerService,
    {
      provide: APP_INITIALIZER,
      useFactory: initializeLockManagement,
      deps: [UIRouter, RecordLockGuard, LockPerformanceOptimizerService],
      multi: true
    }
  ]
})
export class AppWithLockManagementModule { }

/**
 * Example: Enhanced state definitions with lock management
 */
import { createLockableState } from './guards/record-lock.guard';

// Nonconformance states with lock management
export const nonconformanceStates = [
  // Base nonconformance state
  {
    name: 'app.nonconformance',
    url: '/nonconformance',
    abstract: true,
    component: 'nonconformanceComponent'
  },
  
  // NC List - no lock required
  {
    name: 'app.nonconformance.list',
    url: '/list',
    component: 'nonconformanceListComponent'
  },
  
  // NC View - read-only, no lock required
  {
    name: 'app.nonconformance.view',
    url: '/view/:id',
    component: 'nonconformanceViewComponent'
  },
  
  // NC Edit - requires lock management
  createLockableState({
    name: 'app.nonconformance.edit',
    url: '/edit/:id',
    component: 'nonconformanceEditComponent',
    requiresLock: true,
    autoAcquireLock: true,
    moduleName: 'NC',
    recordIdParam: 'id'
  }),
  
  // NC Create - requires lock for new records
  createLockableState({
    name: 'app.nonconformance.create',
    url: '/create',
    component: 'nonconformanceCreateComponent',
    requiresLock: true,
    autoAcquireLock: true,
    moduleName: 'NC'
  })
];

/**
 * Example: Main app component template with lock management
 */
export const APP_TEMPLATE_WITH_LOCKS = `
<div class="tip-app">
  <!-- Global lock conflict notifications -->
  <tip-lock-conflict-notification></tip-lock-conflict-notification>
  
  <!-- Existing app header -->
  <div class="app-header">
    <!-- Header content -->
  </div>
  
  <!-- Main content area -->
  <div class="app-content">
    <ui-view></ui-view>
  </div>
  
  <!-- Existing app footer -->
  <div class="app-footer">
    <!-- Footer content -->
  </div>
</div>
`;

/**
 * Example: Service integration in a component
 */
import { Component, OnInit, OnDestroy } from '@angular/core';
import { RecordLockStateService, RecordIdentifier } from './services/record-lock-state.service';

@Component({
  selector: 'enhanced-component-with-locks',
  template: `
    <div class="component-container" 
         [tipOptimisticLock]="recordId"
         [autoAcquireLock]="true"
         (lockStateChange)="onLockStateChange($event)">
      
      <!-- Component header with lock indicator -->
      <div class="component-header">
        <h3>{{ title }}</h3>
        <tip-lock-status-indicator 
          [recordId]="recordId"
          [showAutoRefresh]="true">
        </tip-lock-status-indicator>
      </div>
      
      <!-- Component content -->
      <div class="component-content">
        <!-- Your existing content -->
      </div>
      
      <!-- Component actions -->
      <div class="component-actions">
        <button 
          class="btn btn-primary"
          [disabled]="!canSave"
          (click)="save()">
          Save
        </button>
      </div>
    </div>
  `
})
export class EnhancedComponentWithLocks implements OnInit, OnDestroy {
  recordId: RecordIdentifier = {
    moduleName: 'NC',
    recordId: 12345,
    businessUnit: 'MAIN'
  };
  
  title = 'Enhanced Component';
  canSave = false;

  constructor(private lockStateService: RecordLockStateService) {}

  ngOnInit() {
    // Component initialization logic
  }

  ngOnDestroy() {
    // Component cleanup logic
  }

  onLockStateChange(event: any) {
    this.canSave = event.canSave;
  }

  async save() {
    if (this.canSave) {
      // Perform save operation
    }
  }
}

/**
 * CSS Integration Example
 */
export const GLOBAL_STYLES_INTEGRATION = `
/* Add to your main styles.css or app.scss */
@import './app/styles/record-lock-styles.css';

/* Additional app-specific lock styles */
.tip-main-content {
  position: relative;
}

.tip-main-content.has-lock-conflicts {
  padding-top: 60px; /* Make room for conflict notifications */
}

/* Custom lock indicator positioning for specific layouts */
.tip-sidebar .lock-status-indicator {
  position: sticky;
  top: 10px;
  z-index: 100;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .tip-main-content.has-lock-conflicts {
    padding-top: 80px;
  }
}
`;

/**
 * Environment Configuration Example
 */
export const ENVIRONMENT_CONFIG = {
  production: false,
  lockManagement: {
    heartbeatInterval: 30000,      // 30 seconds
    lockRefreshInterval: 60000,    // 1 minute
    performanceMode: false,        // Enable in production
    debugLogging: true,            // Disable in production
    maxConflictNotifications: 5,   // Maximum concurrent notifications
    autoRetryFailedLocks: true,    // Retry failed lock operations
    crossTabSyncEnabled: true      // Enable cross-tab synchronization
  }
};

/**
 * Performance Monitoring Integration
 */
export class LockManagementMonitor {
  constructor(private performanceOptimizer: LockPerformanceOptimizerService) {
    this.setupMonitoring();
  }

  private setupMonitoring() {
    // Monitor performance metrics
    this.performanceOptimizer.getPerformanceMetrics().subscribe(metrics => {
      if (metrics.averageResponseTime > 1000) {
        console.warn('Lock operations are slow:', metrics);
      }
      
      if (metrics.lockOperations > 100) {
        console.info('High lock activity detected:', metrics);
      }
    });

    // Check recommendations periodically
    setInterval(() => {
      const recommendations = this.performanceOptimizer.getOptimizationRecommendations();
      if (recommendations.length > 0) {
        console.log('Performance recommendations:', recommendations);
      }
    }, 60000); // Every minute
  }
}

/**
 * Testing Helper Functions
 */
export class LockManagementTestHelpers {
  static createMockRecordId(overrides: Partial<RecordIdentifier> = {}): RecordIdentifier {
    return {
      moduleName: 'NC',
      recordId: 12345,
      businessUnit: 'MAIN',
      ...overrides
    };
  }

  static async simulateLockConflict(
    lockService: RecordLockStateService, 
    recordId: RecordIdentifier
  ): Promise<void> {
    // This would be used in unit tests to simulate conflicts
    console.log('Simulating lock conflict for testing:', recordId);
  }

  static mockWebSocketMessage(topic: string, data: any): void {
    // Helper for testing WebSocket message handling
    console.log('Mock WebSocket message:', { topic, data });
  }
}

/**
 * Migration Guide for Existing Components
 */
export const MIGRATION_STEPS = `
MIGRATION GUIDE: Adding Lock Management to Existing Components

1. IMPORT THE MODULE
   - Add RecordLockManagementModule to your feature module imports

2. UPDATE COMPONENT TEMPLATES
   - Add <tip-lock-conflict-notification> to your main app template
   - Add [tipOptimisticLock] directive to forms that need lock management
   - Add <tip-lock-status-indicator> components where lock status should be visible

3. UPDATE COMPONENT CLASSES
   - Inject RecordLockStateService in components that manage lockable records
   - Initialize lock state in ngOnInit
   - Handle lock state changes in component methods
   - Clean up subscriptions in ngOnDestroy

4. UPDATE STATE DEFINITIONS
   - Use createLockableState() helper for states that require lock management
   - Configure requiresLock and autoAcquireLock properties

5. UPDATE STYLES
   - Import record-lock-styles.css
   - Add custom styles for your specific layouts

6. TESTING
   - Update unit tests to handle lock management
   - Use LockManagementTestHelpers for testing lock scenarios
   - Test cross-tab synchronization manually

7. DEPLOYMENT
   - Configure environment settings for lock management
   - Monitor performance metrics in production
   - Set up logging for lock-related issues
`;

export default {
  APP_TEMPLATE_WITH_LOCKS,
  GLOBAL_STYLES_INTEGRATION,
  ENVIRONMENT_CONFIG,
  MIGRATION_STEPS
};