import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MdManufacturingPlanOperationCodeSkillLevelRelationModule } from "./mdManufacturingPlanOperationCodeSkillLevelRelation/mdManufacturingPlanOperationCodeSkillLevelRelation.module";
import { MdManufacturingPlanOperationCodeQueryModule } from "./mdManufacturingPlanOperationCodeQuery/mdManufacturingPlanOperationCodeQuery.module";
import { MdManufacturingPlanOperationCodeListModule } from "./mdManufacturingPlanOperationCodeList/mdManufacturingPlanOperationCodeList.module";
import { MdManufacturingPlanOperationCodeDetailsModule } from "./mdManufacturingPlanOperationCodeDetails/mdManufaturingPlanOperationCodeDetails.module";
import { MdManufacturingPlanOperationCodeDefectCodeRelationModule } from "./mdManufacturingPlanOperationCodeDefectCodeRelation/mdManufacturingPlanOperationCodeDefectCodeRelation.module";
import { MdManufacturingPlanOperationCodeDataCaptureModule } from "./mdManufacturingPlanOperationCodeDataCapture/mdManufacturingPlanOperationCodeDataCapture.module";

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
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    component: MdManufacturingPlanOperationCodeSkillLevelRelationModule
  }
])
  
  ],
})
class MdManufacturingPlanOperationCodeModule { }

export { MdManufacturingPlanOperationCodeModule };