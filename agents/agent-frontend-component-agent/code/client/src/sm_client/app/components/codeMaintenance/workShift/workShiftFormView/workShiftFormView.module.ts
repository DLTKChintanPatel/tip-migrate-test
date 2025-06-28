import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { FormsModule } from '@angular/forms';
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import {UIRouterModule} from "@uirouter/angular";
import {WorkShiftFormView} from "./workShiftFormView.component";
import {workShiftFormViewState} from "./workShiftFormView.state";

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [
                workShiftFormViewState
            ]
        }),
    ],
    declarations: [WorkShiftFormView]
})
class WorkShiftFormViewModule { }

export { WorkShiftFormViewModule };
