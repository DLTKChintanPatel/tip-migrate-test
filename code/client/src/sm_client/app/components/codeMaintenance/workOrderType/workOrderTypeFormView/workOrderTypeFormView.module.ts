import {NgModule} from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {TipAttributeDirectivesModule} from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import {WorkOrderTypeFormView} from "./workOrderTypeFormView.component";
// MIGRATION: State import removed - state file disabled
// import {workOrderTypeFormViewState} from './workOrderTypeFormView.component';

@NgModule({
    imports: [
        FormsModule,
		TipTrimSpaceModule,
        CommonModule,
        TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
    ],
    declarations: [WorkOrderTypeFormView],
})
class WorkOrderTypeFormViewModule { }

export { WorkOrderTypeFormViewModule };