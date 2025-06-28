import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericApprovalModule } from "../../common/genericApproval/genericApproval.module";
import { WorkOrderApprovalComponent } from "./workOrderApproval.component";
import { WorkOrderApprovalState } from "./workOrderApproval.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GenericApprovalModule,
        UIRouterModule.forChild({
            states: [
                WorkOrderApprovalState
              ]
        })

    ],
    declarations: [
        WorkOrderApprovalComponent
    ],
})
class WorkOrderApprovalModule {};

export { WorkOrderApprovalModule };