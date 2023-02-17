// // LINT_TAG 84BD42B6142ED455D2EDFD034D10FC813357415F7949E68D467FB987ED0A273E
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeDefectCodeRelationState } from "./mdManufacturingPlanOperationCodeDefectCodeRelation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeDefectCodeRelationState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeDefectCodeRelationModule { }

export { MdManufacturingPlanOperationCodeDefectCodeRelationModule };
