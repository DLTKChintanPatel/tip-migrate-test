import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { UIRouterModule } from "@uirouter/angular";

import { complaintCodeFormViewState } from './complaintCodeFormView.state';
import { ComplaintCodeFormView } from './complaintCodeFormView.component';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                complaintCodeFormViewState
            ]
        }),
    ],
    declarations: [ComplaintCodeFormView]
})
class ComplaintCodeFormViewModule { }

export { ComplaintCodeFormViewModule };