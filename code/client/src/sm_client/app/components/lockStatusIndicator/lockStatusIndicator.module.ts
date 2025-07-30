import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LockStatusIndicatorComponent } from './lockStatusIndicator.component';

@NgModule({
    declarations: [
        LockStatusIndicatorComponent
    ],
    imports: [
        CommonModule
    ],
    exports: [
        LockStatusIndicatorComponent
    ]
})
export class LockStatusIndicatorModule { }