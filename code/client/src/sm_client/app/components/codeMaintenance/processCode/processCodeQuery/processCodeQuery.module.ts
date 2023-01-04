import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { processCodeQueryState } from './processCodeQuery.state';
import { ProcessCodeQuery } from './processCodeQuery.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                processCodeQueryState
            ]
        }),
    ],
    declarations: [ProcessCodeQuery],
})

export class ProcessCodeQueryModule { }