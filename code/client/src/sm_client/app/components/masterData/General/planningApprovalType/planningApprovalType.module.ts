import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIRouterModule } from '@uirouter/angular';
import { PlanningApprovalTypeState } from './planningApprovalType.state';
import { PlanningApprovalTypeFormViewModule } from './planningApprovalTypeFormView/planningApprovalTypeFormView.module';
import { PlanningApprovalTypeQueryModule } from './planningApprovalTypeQuery/planningApprovalTypeQuery.module';
import { PlanningApprovalTypeComponent } from './planningApprovalType.component';
import { PlanningApprovalTypeListModule } from './planningApprovalTypeList/planningApprovalTypeList.module';

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        PlanningApprovalTypeState
      ]
    }),
    PlanningApprovalTypeQueryModule,
    PlanningApprovalTypeListModule,
    PlanningApprovalTypeFormViewModule,
  ],
  declarations: [ PlanningApprovalTypeComponent ],
})
export class PlanningApprovalTypeModule { }
