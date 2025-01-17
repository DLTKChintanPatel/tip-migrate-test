import { NgModule } from '@angular/core';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from '@uirouter/angular';
import { recordLockQueryState } from './recordLockQuery.state';
import { RecordLockQuery } from './recordLockQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        CommonModule,
        TipDateFieldModule,
        UIRouterModule.forChild({
            states: [
                recordLockQueryState
            ]
        }),
    ],
    declarations: [RecordLockQuery],
})

export class RecordLockQueryModule { }