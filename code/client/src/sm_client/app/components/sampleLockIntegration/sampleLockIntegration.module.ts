import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SampleLockIntegrationComponent } from './sampleLockIntegration.component';
import { LockStatusIndicatorModule } from '../lockStatusIndicator/lockStatusIndicator.module';

@NgModule({
    declarations: [
        SampleLockIntegrationComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        LockStatusIndicatorModule
    ],
    exports: [
        SampleLockIntegrationComponent
    ]
})
export class SampleLockIntegrationModule { }