import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { recordLockFormViewState } from './recordLockFormView.state';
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
        UIRouterModule.forChild({
            states: [
                recordLockFormViewState
            ]
        }),
    ],
    declarations: [RecordLockFormView]
})

export class RecordLockFormViewModule { };