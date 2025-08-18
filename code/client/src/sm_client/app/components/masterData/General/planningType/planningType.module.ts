import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { PlanningTypeQueryModule } from './planningTypeQuery/planningTypeQuery.module';
import { PlanningTypeListModule } from './planningTypeList/planningTypeList.module';
import { PlanningTypeFormViewModule } from './planningTypeFormView/planningTypeFormView.module';
import { PlanningType }  from './planningType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { planningTypeState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        PlanningTypeQueryModule,PlanningTypeListModule,
    PlanningTypeFormViewModule
  ],
  declarations: [ PlanningType ],
  
})
class PlanningTypeModule { }

export { PlanningTypeModule };

