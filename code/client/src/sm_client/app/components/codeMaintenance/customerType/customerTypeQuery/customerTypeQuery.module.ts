import { NgModule } from '@angular/core';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from '@uirouter/angular';
import { customerTypeQueryState } from './customerTypeQuery.state';
import { CustomerTypeQuery } from './customerTypeQuery.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { DxCheckBoxModule } from 'devextreme-angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        DxCheckBoxModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                customerTypeQueryState
            ]
        }),
    ],
    declarations: [CustomerTypeQuery],
})

export class CustomerTypeQueryModule { }