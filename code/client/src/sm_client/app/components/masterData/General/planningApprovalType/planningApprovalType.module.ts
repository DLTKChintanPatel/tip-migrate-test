import { NgModule } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { CommonModule } from '@angular/common';
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { PlanningApprovalTypeFormViewModule } from './planningApprovalTypeFormView/planningApprovalTypeFormView.module';
import { PlanningApprovalTypeQueryModule } from './planningApprovalTypeQuery/planningApprovalTypeQuery.module';
import { PlanningApprovalTypeComponent } from './planningApprovalType.component';
import { PlanningApprovalTypeListModule } from './planningApprovalTypeList/planningApprovalTypeList.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        PlanningApprovalTypeQueryModule, PlanningApprovalTypeListModule,
        PlanningApprovalTypeFormViewModule,
        PlanningApprovalTypeComponent
    ],
})
export class PlanningApprovalTypeModule { }
