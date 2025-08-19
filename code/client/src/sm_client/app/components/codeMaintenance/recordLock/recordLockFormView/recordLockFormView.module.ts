import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
// MIGRATION: UI-Router disabled during Angular Router migration
// import { } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { recordLockFormViewState } from ...;
import { RecordLockFormView } from './recordLockFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [RecordLockFormView]
})

export class RecordLockFormViewModule { };