import { FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { manufacturerFormViewState } from './manufacturerFormView.state';
import { ManufacturerFormView } from './manufacturerFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                manufacturerFormViewState
            ]
        }),
    ],
    declarations: [ManufacturerFormView]
})

export class ManufacturerFormViewModule { };