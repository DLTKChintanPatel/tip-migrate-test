// LINT_TAG J24E6F8A0B2C4D6E8F0A2B4C6D8E0F2A4B6C8D0E2F4A6B8C0D2E4F6A8B0C2D4E
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

// Components
import { SessionConflictAlertComponent } from './sessionConflictAlert.component';

// Services
import { MultiSessionDetectionService } from '../../common/sessionTracking/multiSessionDetection.service';
import { EnhancedRecordLockUtils } from '../../utils/enhancedRecordLockUtils';

@NgModule({
    declarations: [
        SessionConflictAlertComponent
    ],
    imports: [
        CommonModule,
        HttpClientModule
    ],
    providers: [
        MultiSessionDetectionService,
        EnhancedRecordLockUtils
    ],
    exports: [
        SessionConflictAlertComponent
    ]
})
export class SessionManagementModule { }