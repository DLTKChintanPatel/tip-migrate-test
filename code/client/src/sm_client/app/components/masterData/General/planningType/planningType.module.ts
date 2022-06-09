import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { PlanningTypeQueryModule } from './planningTypeQuery/planningTypeQuery.module';
import { PlanningTypeListModule } from './planningTypeList/planningTypeList.module';
import { PlanningTypeFormViewModule } from './planningTypeFormView/planningTypeFormView.module';
import { PlanningType }  from './planningType.component';
import { planningTypeState } from './planningType.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        planningTypeState
      ]
    }),
    PlanningTypeQueryModule,
    PlanningTypeListModule,
    PlanningTypeFormViewModule
  ],
  declarations: [ PlanningType ],
  entryComponents: []
})
class PlanningTypeModule { }

export { PlanningTypeModule };

