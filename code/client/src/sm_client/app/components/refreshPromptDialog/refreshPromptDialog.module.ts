import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalModule } from 'ngx-bootstrap/modal';
import { RefreshPromptDialogComponent } from './refreshPromptDialog.component';

@NgModule({
    declarations: [
        RefreshPromptDialogComponent
    ],
    imports: [
        CommonModule,
        ModalModule
    ],
    exports: [
        RefreshPromptDialogComponent
    ]
})
export class RefreshPromptDialogModule { }