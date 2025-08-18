import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericApprovalModule } from "../../../common/genericApproval/genericApproval.module";
import { MdWorkOrderApprovalsComponent } from "./mdWorkOrderApprovals.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdWorkOrderApprovalsState } from ...;

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GenericApprovalModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        MdWorkOrderApprovalsComponent
    ],
})
class MdWorkOrderApprovalsModule {};

export { MdWorkOrderApprovalsModule };