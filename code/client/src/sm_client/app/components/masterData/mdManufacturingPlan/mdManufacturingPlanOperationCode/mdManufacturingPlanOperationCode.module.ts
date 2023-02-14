import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeState } from "./mdManufacturingPlanOperationCode.state";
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
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeModule { }

export { MdManufacturingPlanOperationCodeModule };