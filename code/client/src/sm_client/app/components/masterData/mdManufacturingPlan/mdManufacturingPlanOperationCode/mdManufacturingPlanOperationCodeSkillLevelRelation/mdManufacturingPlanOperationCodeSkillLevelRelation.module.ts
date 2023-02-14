// // LINT_TAG 6536861809A36782458F5D402056A40390A62305BBB8A8C68AB141F77F16536C

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { mdManufacturingPlanOperationCodeSkillLevelRelationState } from "./mdManufactruingPlanOperationCodeSkillLevelRelation.state";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        mdManufacturingPlanOperationCodeSkillLevelRelationState
      ]
    }),
  ],
  entryComponents: []
})
class MdManufacturingPlanOperationCodeSkillLevelRelationModule { }

export { MdManufacturingPlanOperationCodeSkillLevelRelationModule };
