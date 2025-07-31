import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalModule } from 'ngx-bootstrap/modal';
import { LockConflictDialogComponent } from './lockConflictDialog.component';

@NgModule({
    declarations: [
        LockConflictDialogComponent
    ],
    imports: [
        CommonModule,
        ModalModule
    ],
    exports: [
        LockConflictDialogComponent
    ]
})
export class LockConflictDialogModule { }