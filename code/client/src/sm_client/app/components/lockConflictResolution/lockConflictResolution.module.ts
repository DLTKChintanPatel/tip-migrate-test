import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LockConflictResolutionComponent } from './lockConflictResolution.component';

@NgModule({
    declarations: [
        LockConflictResolutionComponent
    ],
    imports: [
        CommonModule
    ],
    exports: [
        LockConflictResolutionComponent
    ]
})
export class LockConflictResolutionModule { }