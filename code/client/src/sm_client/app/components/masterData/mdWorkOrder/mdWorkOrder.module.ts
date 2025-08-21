import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { MdWorkOrderComponent } from "./mdWorkOrder.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
// TipNavigationBarModule import removed - invalid reference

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
    ],
    declarations: [
        MdWorkOrderComponent
    ],})
class MdWorkOrderModule {};

export { MdWorkOrderModule };