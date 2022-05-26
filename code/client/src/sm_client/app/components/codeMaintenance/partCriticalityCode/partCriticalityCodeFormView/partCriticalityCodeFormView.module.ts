import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from '@uirouter/angular';

import { PartCriticalityCodeFormView } from './partCriticalityCodeFormView.component';
import { partCriticalityCodeFormViewState } from './partCriticalityCodeFormView.state';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                partCriticalityCodeFormViewState
            ]
        }),
    ],
    declarations: [PartCriticalityCodeFormView],
})

class PartCriticalityCodeFormViewModule { }

export { PartCriticalityCodeFormViewModule };