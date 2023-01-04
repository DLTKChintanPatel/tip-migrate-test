import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { recordLockQueryState } from './recordLockQuery.state';
import { RecordLockQuery } from './recordLockQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                recordLockQueryState
            ]
        }),
    ],
    declarations: [RecordLockQuery],
})

export class RecordLockQueryModule { }