import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GenericApprovalModule } from "../../../common/genericApproval/genericApproval.module";
import { MdWorkOrderApprovalsComponent } from "./mdWorkOrderApprovals.component";
import { mdWorkOrderApprovalsState } from "./mdWorkOrderApprovals.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GenericApprovalModule,
        UIRouterModule.forChild({
            states: [
                mdWorkOrderApprovalsState
              ]
        })

    ],
    declarations: [
        MdWorkOrderApprovalsComponent
    ],
})
class MdWorkOrderApprovalsModule {};

export { MdWorkOrderApprovalsModule };