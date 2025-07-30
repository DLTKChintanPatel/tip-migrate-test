import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Services
import { RecordLockStateService } from '../services/record-lock-state.service';

// Components
import { LockStatusIndicatorComponent } from '../components/lockStatusIndicator/lock-status-indicator.component';
import { LockConflictNotificationComponent } from '../components/lockConflictNotification/lock-conflict-notification.component';

// Directives
import { OptimisticLockDirective } from '../directives/optimistic-lock.directive';

// Pipes (if needed for formatting)
// import { LockStatusPipe } from '../pipes/lock-status.pipe';

@NgModule({
  declarations: [
    LockStatusIndicatorComponent,
    LockConflictNotificationComponent,
    OptimisticLockDirective
    // LockStatusPipe
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    RecordLockStateService
  ],
  exports: [
    LockStatusIndicatorComponent,
    LockConflictNotificationComponent,
    OptimisticLockDirective
    // LockStatusPipe
  ]
})
export class RecordLockManagementModule { }