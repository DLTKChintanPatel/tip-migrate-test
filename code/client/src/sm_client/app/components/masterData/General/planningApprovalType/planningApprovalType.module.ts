import { NgModule } from '@angular/core';
import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router import disabled during Angular Router migration
// import { UIRouterModule } from '@uirouter/angular';
// MIGRATION: State files will be converted to Angular Router routes
// import { PlanningApprovalTypeState } from ...;
import { PlanningApprovalTypeFormViewModule } from './planningApprovalTypeFormView/planningApprovalTypeFormView.module';
import { PlanningApprovalTypeQueryModule } from './planningApprovalTypeQuery/planningApprovalTypeQuery.module';
import { PlanningApprovalTypeComponent } from './planningApprovalType.component';
import { PlanningApprovalTypeListModule } from './planningApprovalTypeList/planningApprovalTypeList.module';

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        PlanningApprovalTypeQueryModule,PlanningApprovalTypeListModule,
    PlanningApprovalTypeFormViewModule,
  ],
  declarations: [ PlanningApprovalTypeComponent ],
})
export class PlanningApprovalTypeModule { }
