import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanOperationCodeState } from ...;
import { MdManufacturingPlanOperationCodeSkillLevelRelationModule } from "./mdManufacturingPlanOperationCodeSkillLevelRelation/mdManufacturingPlanOperationCodeSkillLevelRelation.module";
import { MdManufacturingPlanOperationCodeQueryModule } from "./mdManufacturingPlanOperationCodeQuery/mdManufacturingPlanOperationCodeQuery.module";
import { MdManufacturingPlanOperationCodeListModule } from "./mdManufacturingPlanOperationCodeList/mdManufacturingPlanOperationCodeList.module";
import { MdManufacturingPlanOperationCodeDetailsModule } from "./mdManufacturingPlanOperationCodeDetails/mdManufaturingPlanOperationCodeDetails.module";
import { MdManufacturingPlanOperationCodeDefectCodeRelationModule } from "./mdManufacturingPlanOperationCodeDefectCodeRelation/mdManufacturingPlanOperationCodeDefectCodeRelation.module";
import { MdManufacturingPlanOperationCodeDataCaptureModule } from "./mdManufacturingPlanOperationCodeDataCapture/mdManufacturingPlanOperationCodeDataCapture.module";
import { MdManufacturingPlanOperationCodeApprovalsModule } from "./mdManufacturingPlanOperationCodeApprovals/mdManufacturingPlanOperationCodeApprovals.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    MdManufacturingPlanOperationCodeSkillLevelRelationModule,
    MdManufacturingPlanOperationCodeQueryModule,
    MdManufacturingPlanOperationCodeListModule,
    MdManufacturingPlanOperationCodeDetailsModule,
    MdManufacturingPlanOperationCodeDefectCodeRelationModule,
    MdManufacturingPlanOperationCodeDataCaptureModule,
    MdManufacturingPlanOperationCodeApprovalsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
})
class MdManufacturingPlanOperationCodeModule { }

export { MdManufacturingPlanOperationCodeModule };