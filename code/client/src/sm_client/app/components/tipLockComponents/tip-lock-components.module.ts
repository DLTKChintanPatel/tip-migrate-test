import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Services
import { RecordLockWebSocketService } from '../../services/record-lock-websocket.service';

// Components
import { TipLockStatusIndicatorComponent } from './tip-lock-status-indicator/tip-lock-status-indicator.component';
import { TipLockConflictModalComponent } from './tip-lock-conflict-modal/tip-lock-conflict-modal.component';
import { TipLockWarningDialogComponent } from './tip-lock-warning-dialog/tip-lock-warning-dialog.component';
import { TipLockAdminDashboardComponent } from './tip-lock-admin-dashboard/tip-lock-admin-dashboard.component';
import { TipLockHistoryAuditComponent } from './tip-lock-history-audit/tip-lock-history-audit.component';
import { TipLockUserPreferencesComponent } from './tip-lock-user-preferences/tip-lock-user-preferences.component';

// Directives
import { TipLockManagerDirective } from './directives/tip-lock-manager.directive';
import { TipLockProtectedDirective } from './directives/tip-lock-protected.directive';

// Import existing shared modules that should be available
// Note: These imports assume the existing TIP architecture
// import { TipBasicComponentsModule } from '../tipBasicComponents'; // Grid, etc.
// import { TipProcessComponentsModule } from '../tipProcessComponents'; // Shared process components

@NgModule({
  declarations: [
    // Components
    TipLockStatusIndicatorComponent,
    TipLockConflictModalComponent,
    TipLockWarningDialogComponent,
    TipLockAdminDashboardComponent,
    TipLockHistoryAuditComponent,
    TipLockUserPreferencesComponent,
    
    // Directives
    TipLockManagerDirective,
    TipLockProtectedDirective
  ],
  imports: [
    CommonModule,
    FormsModule
    // TipBasicComponentsModule,
    // TipProcessComponentsModule
  ],
  providers: [
    RecordLockWebSocketService
  ],
  exports: [
    // Export all components for use in other modules
    TipLockStatusIndicatorComponent,
    TipLockConflictModalComponent,
    TipLockWarningDialogComponent,
    TipLockAdminDashboardComponent,
    TipLockHistoryAuditComponent,
    TipLockUserPreferencesComponent,
    
    // Export directives
    TipLockManagerDirective,
    TipLockProtectedDirective
  ]
})
export class TipLockComponentsModule { }

// Convenience exports for external use
export * from './tip-lock-status-indicator/tip-lock-status-indicator.component';
export * from './tip-lock-conflict-modal/tip-lock-conflict-modal.component';
export * from './tip-lock-warning-dialog/tip-lock-warning-dialog.component';
export * from './tip-lock-admin-dashboard/tip-lock-admin-dashboard.component';
export * from './tip-lock-history-audit/tip-lock-history-audit.component';
export * from './tip-lock-user-preferences/tip-lock-user-preferences.component';
export * from './directives/tip-lock-manager.directive';
export * from './directives/tip-lock-protected.directive';
export * from '../../services/record-lock-websocket.service';