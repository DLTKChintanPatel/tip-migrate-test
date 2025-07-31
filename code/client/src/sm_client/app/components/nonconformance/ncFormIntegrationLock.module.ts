import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Components
import { NcFormIntegrationLockComponent } from './ncFormIntegrationLock.component';
import { NcConflictResolutionComponent } from './ncConflictResolution.component';

// Services
import { NcFormLockManagerService } from './ncFormLockManager.service';
import { NcFormExitHandlerService } from './ncFormExitHandler.service';
import { NonconformanceEnhancedLockController } from './nonconformanceEnhancedLock.controller';

// Utilities
import { NcFormLockValidationUtil } from '../../utils/ncFormLockValidation.util';

// Existing services that we depend on
import NonconformanceService from './nonconformance.service';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { NotificationService } from '../../common/notification/notification.service';

@NgModule({
    declarations: [
        NcFormIntegrationLockComponent,
        NcConflictResolutionComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        RouterModule
    ],
    providers: [
        NcFormLockManagerService,
        NcFormExitHandlerService,
        NonconformanceEnhancedLockController,
        {
            provide: NcFormLockValidationUtil,
            useFactory: (nonconformanceService: NonconformanceService) => {
                return new NcFormLockValidationUtil(nonconformanceService);
            },
            deps: [NonconformanceService]
        }
    ],
    exports: [
        NcFormIntegrationLockComponent,
        NcConflictResolutionComponent
    ]
})
export class NcFormIntegrationLockModule { 
    
    constructor() {
        console.log('NC Form Integration Lock Module initialized');
    }
}