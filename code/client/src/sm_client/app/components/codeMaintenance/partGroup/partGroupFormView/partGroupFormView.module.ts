import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { PartGroupFormView } from './partGroupFormView.component';
import { partGroupFormViewState } from './partGroupFormView.state';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';

@NgModule({
    imports: [
        FormsModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                partGroupFormViewState
            ],
        }),
    ],
    declarations: [PartGroupFormView],
})

class PartGroupFormViewModule { }

export { PartGroupFormViewModule }; 