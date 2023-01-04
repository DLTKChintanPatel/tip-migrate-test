import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { complaintCodeFormViewState } from './complaintCodeFormView.state';
import { ComplaintCodeFormView } from './complaintCodeFormView.component';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
        FormsModule,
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