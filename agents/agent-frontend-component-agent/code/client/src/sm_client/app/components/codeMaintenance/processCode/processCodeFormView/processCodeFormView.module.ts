import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from '@angular/core';
import { UIRouterModule } from '@uirouter/angular';
import { processCodeFormViewState } from './processCodeFormView.state';
import { ProcessCodeFormView } from './processCodeFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { CommonModule } from '@angular/common';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        CommonModule,
        UIRouterModule.forChild({
            states: [
                processCodeFormViewState
            ]
        }),
    ],
    declarations: [ProcessCodeFormView]
})

export class ProcessCodeFormViewModule { };