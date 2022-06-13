import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { manufacturerQueryState } from './manufacturerQuery.state';
import { ManufacturerQuery } from './manufacturerQuery.component';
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
                manufacturerQueryState
            ]
        }),
    ],
    declarations: [ManufacturerQuery],
})

export class ManufacturerQueryModule { }