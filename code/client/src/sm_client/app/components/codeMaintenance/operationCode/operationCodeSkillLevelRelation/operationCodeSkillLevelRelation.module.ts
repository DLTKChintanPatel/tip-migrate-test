'use strict';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeSkillLevelRelationComponent } from "./operationCodeSkillLevelRelation.component";
import { operationCodeSkillLevelRelationState } from "./operationCodeSkillLevelRelation.state";
import { InspectionSkillLevelFindFormModule } from "../../../common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
      InspectionSkillLevelFindFormModule,
      UIRouterModule.forChild({
        states: [
            operationCodeSkillLevelRelationState
        ]
      }),
    ],
    declarations: [OperationCodeSkillLevelRelationComponent]
  })

class OperationCodeSkillLevelRelationModule { }

export { OperationCodeSkillLevelRelationModule };
