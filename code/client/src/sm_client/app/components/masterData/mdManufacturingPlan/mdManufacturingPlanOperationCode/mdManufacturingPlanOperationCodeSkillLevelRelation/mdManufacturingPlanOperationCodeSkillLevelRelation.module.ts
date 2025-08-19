// // LINT_TAG 6536861809A36782458F5D402056A40390A62305BBB8A8C68AB141F77F16536C

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { mdManufacturingPlanOperationCodeSkillLevelRelationState } from ...;


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
  
})
class MdManufacturingPlanOperationCodeSkillLevelRelationModule { }

export { MdManufacturingPlanOperationCodeSkillLevelRelationModule };
