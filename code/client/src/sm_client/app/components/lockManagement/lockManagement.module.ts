import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalModule } from 'ngx-bootstrap/modal';

// Import all lock-related components and services
import { LockStatusIndicatorModule } from '../lockStatusIndicator/lockStatusIndicator.module';
import { LockConflictDialogModule } from '../lockConflictDialog/lockConflictDialog.module';
import { RefreshPromptDialogModule } from '../refreshPromptDialog/refreshPromptDialog.module';

// Import services
import { LockStateService } from '../../common/lockStateService/lockState.service';
import { LockStateHelperService } from '../../common/lockStateService/lockStateHelper.service';

@NgModule({
    imports: [
        CommonModule,
        ModalModule,
        LockStatusIndicatorModule,
        LockConflictDialogModule,
        RefreshPromptDialogModule
    ],
    exports: [
        LockStatusIndicatorModule,
        LockConflictDialogModule,
        RefreshPromptDialogModule
    ],
    providers: [
        LockStateService,
        LockStateHelperService
    ]
})
export class LockManagementModule { }