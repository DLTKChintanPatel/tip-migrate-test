'use strict';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router"; 
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { OperationCodeSkillLevelRelationComponent } from "./operationCodeSkillLevelRelation.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { operationCodeSkillLevelRelationState } from ...;
import { InspectionSkillLevelFindFormModule } from "../../../common/findFormAngular/inspectionSkillLevelFindForm/inspectionSkillLevelFindForm.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      GridModule,
      InspectionSkillLevelFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [OperationCodeSkillLevelRelationComponent]
  })

class OperationCodeSkillLevelRelationModule { }

export { OperationCodeSkillLevelRelationModule };
