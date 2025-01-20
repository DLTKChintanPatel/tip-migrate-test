import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { customerTypeFormViewState } from './customerTypeFormView.state';
import { CustomerTypeFormView } from './customerTypeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';
import { DxCheckBoxModule } from "devextreme-angular";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                customerTypeFormViewState
            ]
        }),
    ],
    declarations: [CustomerTypeFormView]
})

export class CustomerTypeFormViewModule { };