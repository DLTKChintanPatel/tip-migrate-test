import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DxLoadPanelModule, DxPopupModule, DxButtonModule, DxListModule, DxTreeViewModule } from 'devextreme-angular';

// Services
import { LockStateService } from './services/lock-state.service';
import { LockWebSocketService } from './services/lock-websocket.service';
import { LockPersistenceService } from './services/lock-persistence.service';
import { LockDebugService } from './services/lock-debug.service';
import { LockGuardService } from './guards/lock-guard.service';

// Components
import { ConflictResolutionComponent } from './components/conflict-resolution/conflict-resolution.component';
import { LockStatusComponent } from './components/lock-status/lock-status.component';
import { LockDebugPanelComponent } from './components/debug-panel/lock-debug-panel.component';

// Directives
import { LockAwareDirective } from './directives/lock-aware.directive';
import { AutoSaveDirective } from './directives/auto-save.directive';

@NgModule({
  declarations: [
    ConflictResolutionComponent,
    LockStatusComponent,
    LockDebugPanelComponent,
    LockAwareDirective,
    AutoSaveDirective
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DxLoadPanelModule,
    DxPopupModule,
    DxButtonModule,
    DxListModule,
    DxTreeViewModule
  ],
  providers: [
    LockStateService,
    LockWebSocketService,
    LockPersistenceService,
    LockDebugService,
    LockGuardService
  ],
  exports: [
    ConflictResolutionComponent,
    LockStatusComponent,
    LockDebugPanelComponent,
    LockAwareDirective,
    AutoSaveDirective
  ]
})
export class LockCoordinationModule {
  constructor(
    private lockStateService: LockStateService,
    private lockDebugService: LockDebugService
  ) {
    // Initialize lock coordination system
    this.initializeLockCoordination();
  }

  private initializeLockCoordination(): void {
    console.log('Lock Coordination Module initialized');
    
    // Enable debug mode in development
    if (!environment.production) {
      this.lockDebugService.enableDebugging();
    }

    // Set up global error handlers
    this.setupGlobalErrorHandlers();
    
    // Set up browser tab visibility handling
    this.setupVisibilityHandling();
  }

  private setupGlobalErrorHandlers(): void {
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      if (event.reason && event.reason.message && event.reason.message.includes('lock')) {
        this.lockDebugService.logError('GLOBAL', 'Unhandled lock-related promise rejection', event.reason);
        event.preventDefault();
      }
    });

    // Handle general errors
    window.addEventListener('error', (event) => {
      if (event.message && event.message.includes('lock')) {
        this.lockDebugService.logError('GLOBAL', 'Global lock-related error', {
          message: event.message,
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno
        });
      }
    });
  }

  private setupVisibilityHandling(): void {
    // Handle tab visibility changes to manage locks appropriately
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.lockDebugService.logDebugInfo('VISIBILITY', 'Tab became hidden');
        // Could implement logic to release locks or extend them
      } else {
        this.lockDebugService.logDebugInfo('VISIBILITY', 'Tab became visible');
        // Could implement logic to refresh lock status
      }
    });

    // Handle beforeunload to release locks
    window.addEventListener('beforeunload', () => {
      this.lockDebugService.logDebugInfo('LIFECYCLE', 'Page unloading, releasing locks');
      // The lock state service will handle cleanup in its destroy method
    });
  }
}

// Import environment for production check
import { environment } from '../../../../environments/environment';