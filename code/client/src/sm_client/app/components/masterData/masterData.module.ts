import { NgModule } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { MasterDataRoutingModule } from './masterData-routing.module';
import { CommonModule } from '@angular/common';
import { PlanningApprovalTypeModule } from './General/planningApprovalType/planningApprovalType.module';
import { ProjectToPlanApprovalRelationModule } from './General/projectToPlanApprovalRelation/projectToPlanApprovalRelation.module';
import { ProgramToPlanApprovalRelationModule } from './General/programToPlanApprovalRelation/programToPlanApprovalRelation.module';
import { MdManufacturingPlanModule } from './mdManufacturingPlan/mdManufacturingPlan.module';
import { MdWorkOrderModule } from './mdWorkOrder/mdWorkOrder.module';
import { MdRoutingModule } from './mdRouting/mdRouting.module';
// MIGRATION: UI-Router import disabled during Angular Router migration
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { MasterDataComponent  } from './masterData.component';

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        MasterDataRoutingModule,
        PlanningApprovalTypeModule,
        ProjectToPlanApprovalRelationModule,
        ProgramToPlanApprovalRelationModule,
        MdManufacturingPlanModule,
        MdWorkOrderModule,
        MdRoutingModule,
        MasterDataComponent
    ],
    providers: [NavigationService]
})
export class MasterDataModule { }
