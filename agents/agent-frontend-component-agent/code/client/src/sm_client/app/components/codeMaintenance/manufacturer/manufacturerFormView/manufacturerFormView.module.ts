import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { manufacturerFormViewState } from './manufacturerFormView.state';
import { ManufacturerFormView } from './manufacturerFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { CountryCodeFindFormModule } from '../../../common/findFormAngular/countryCodeFindForm/countryCodeFindForm.module';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        CommonModule,
        CountryCodeFindFormModule,
        UIRouterModule.forChild({
            states: [
                manufacturerFormViewState
            ]
        }),
    ],
    declarations: [ManufacturerFormView]
})

export class ManufacturerFormViewModule { };