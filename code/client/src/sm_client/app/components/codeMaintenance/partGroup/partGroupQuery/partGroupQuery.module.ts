import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { partGroupQueryState } from './partGroupQuery.state';
import { PartGroupQuery } from './partGroupQuery.component';
import { FormsModule } from '@angular/forms';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        DxCheckBoxModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                partGroupQueryState
            ],
        }),
    ],
    declarations: [PartGroupQuery],
})

class PartGroupQueryModule { }

export { PartGroupQueryModule };