import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { MdWorkOrderComponent } from "./mdWorkOrder.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdWorkOrderState } from ...;
import { MdWorkOrderApprovalsModule } from "./mdWorkOrderApproval/mdWorkOrderApprovals.module";
import { WOBomModule } from "./woBom/woBom.module";
import { WOListModule } from "./woList/woList.module";
import { WONotesModule } from "./woNotes/woNotes.module";
import { WOOpStepRelModule } from "./woOpStepRel/woOpStepRelmodule";
import { WOPickListModule } from "./woPickList/woPickList.module";
import { WOPriorityModule } from "./woPriority/woPriority.module";
import { WOQueryModule } from "./woQuery/woQuery.module";
import { WorkOrderModule } from "./workOrder/workOrder.module";
import { WOSerialNumbersModule } from "./woSerialNumbers/woSerialNumbers.module";
import { TipAuditTrailModule } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.module";
import { TipNavigationBarModule } from "../../tipBasicComponents/tip-nav-bar/tip-nav-bar.module";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        WOQueryModule,
        WorkOrderModule,
        WOListModule,
        WOPickListModule,
        WOBomModule,
        WOPriorityModule,
        MdWorkOrderApprovalsModule,
        WOSerialNumbersModule,
        WONotesModule,
        WOOpStepRelModule,
        TipAuditTrailModule,
        TipNavigationBarModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        MdWorkOrderComponent
    ],
})
class MdWorkOrderModule {};

export { MdWorkOrderModule };